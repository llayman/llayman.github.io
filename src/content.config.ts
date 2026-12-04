// Content collections, checked by Zod when the site syncs and builds.
// A missing or mistyped field fails `astro check` and `astro build`, naming the file and field.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { hasBrokenLink } from './lib/links';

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

// Lucas's profile for the home page: one entry, `me`. The name is in src/data/site.json.
// A panel row with no value (the line removed, left bare, or "") is left out.
const optionalText = z.preprocess((v) => (v === null || v === '' ? undefined : v), z.string().trim().min(1).optional());
// A panel or service line may link part of its text, written as in Markdown: "CTO, [NSAT Systems](https://nsat.ai)".
const linkedLine = z.string().trim().min(1).refine((line) => !hasBrokenLink(line), 'Write a link as [text](https://…)');
const optionalLine = z.preprocess((v) => (v === null || v === '' ? undefined : v), linkedLine.optional());
// A panel row shown on several lines: a list of lines, or one line as plain text. Bare lines are dropped.
const optionalLines = z.preprocess((v) => {
  const lines = (Array.isArray(v) ? v : [v]).filter((line) => line !== null && line !== undefined && line !== '');
  return lines.length ? lines : undefined;
}, z.array(linkedLine).optional());
const profile = defineCollection({
  loader: file('./src/data/profile.yaml'),
  schema: z.object({
    /** Letters after the name in the heading ("PhD"); left out when bare. */
    postnominals: optionalText,
    /** The short title line under the name, beside the portrait. */
    label: z.string().min(1),
    /** The research sentence under the name. */
    research: z.string().min(1),
    email: z.email(),
    links: z.object({ scholar: z.url(), github: z.url(), orcid: z.url(), linkedin: z.url() }),
    /** Each line of the Role row. */
    role: optionalLines,
    /** Each line of the Dept row. */
    dept: optionalLines,
    room: optionalLine,
    also: optionalLine,
  }),
});

// Recent professional service for the home page: one entry, `recent`, listed in file order (newest first).
const service = defineCollection({
  loader: file('./src/data/service.yaml'),
  schema: z.object({
    items: z
      .array(
        z.object({
          /** "2026", "2024–2026", or "2024–now"; a hyphen is shown as an en dash. */
          years: z
            .string()
            .regex(/^\d{4}([–-](\d{4}|now))?$/, 'Use "2026", "2024–2026" or "2024–now"')
            .transform((years) => years.replace('-', '–')),
          role: z.string().trim().min(1),
          venue: linkedLine,
        }),
      )
      .min(1),
  }),
});

// The home page's selected publications, by BibTeX key. Checked against publications.bib when the page builds.
const selected = defineCollection({
  loader: file('./selected-publications.yaml'),
  schema: z.object({}),
});

export const collections = { courses, term, profile, service, selected };
