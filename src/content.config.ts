// Content collections, checked by Zod when the site syncs and builds.
// A missing or mistyped field fails `astro check` and `astro build`, naming the file and field.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One YAML file per course in src/content/courses/. The catalogue fields are optional and the
// page shows only the ones a course has.
const courses = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/courses' }),
  schema: ({ image }) =>
    z.object({
      code: z.string().regex(/^(SENG|CSC) \d{3}$/, 'Use the form "SENG 401" or "CSC 450"'),
      title: z.string().min(1),
      description: z.string().min(1).optional(),
      credits: z.number().int().positive().optional(),
      /** The catalogue's requirement sentence as printed, label included ("Prerequisite: …"). */
      prerequisites: z.string().min(1).optional(),
      /** This term's Canvas course; shown only while the course is in the current term. */
      canvas: z.url().optional(),
      /** Student-project screenshots; every image needs alt text describing the project shown. */
      screenshots: z
        .array(z.object({ src: image(), alt: z.string().trim().min(1) }))
        .optional(),
    }),
});

// The current term: its label and the codes of the courses running in it. One entry, `current`.
const term = defineCollection({
  loader: file('./src/data/term.yaml'),
  schema: z.object({
    label: z.string().regex(/^(Spring|Summer I|Summer II|Fall) \d{4}$/, 'Use the form "Fall 2026"'),
    /** Leaving the list empty (or the `courses:` line bare) hides the current-term group. */
    courses: z.array(z.string()).nullable().transform((codes) => codes ?? []),
  }),
});

export const collections = { courses, term };
