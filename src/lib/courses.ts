// Course order and grouping for the Courses page and the home page.

export interface CourseLike {
  code: string;
  canvas?: string;
  /** The course's file name in src/content/courses/, without `.yaml`; used in error messages. */
  file: string;
}

const PREFIX_ORDER = ['SENG', 'CSC'];

/** The anchor for a course: "CSC 450" -> "csc-450". */
export function courseAnchor(code: string): string {
  return code.toLowerCase().replace(/\s+/g, '-');
}

/** SENG before CSC, then by number. */
export function compareCourses(a: { code: string }, b: { code: string }): number {
  const [pa, na] = a.code.split(' ');
  const [pb, nb] = b.code.split(' ');
  return PREFIX_ORDER.indexOf(pa) - PREFIX_ORDER.indexOf(pb) || Number(na) - Number(nb);
}

const path = (file: string) => `src/content/courses/${file}.yaml`;

/**
 * Splits the courses into the current term's and the rest, each in page order.
 * Throws, naming the file and field, when a code is used twice, a term code has no course file,
 * or a current-term course has no Canvas address.
 */
export function groupCourses<T extends CourseLike>(courses: T[], termCodes: string[]): { current: T[]; previous: T[] } {
  const byCode = new Map<string, T>();
  for (const course of courses) {
    const other = byCode.get(course.code);
    if (other) {
      throw new Error(`${path(other.file)} and ${path(course.file)}: code: both use "${course.code}"`);
    }
    byCode.set(course.code, course);
  }
  for (const code of termCodes) {
    const course = byCode.get(code);
    if (!course) throw new Error(`src/data/term.yaml: courses: "${code}" matches no code in src/content/courses/`);
    if (!course.canvas) throw new Error(`${path(course.file)}: canvas: ${code} is in the current term but has no Canvas address`);
  }
  const sorted = [...courses].sort(compareCourses);
  return {
    current: sorted.filter((c) => termCodes.includes(c.code)),
    previous: sorted.filter((c) => !termCodes.includes(c.code)),
  };
}
