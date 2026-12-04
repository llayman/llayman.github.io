// Inline links in the profile panel's lines, written as in Markdown: "CTO, [NSAT Systems](https://nsat.ai)".

export interface Segment {
  text: string;
  href?: string;
}

const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

/** Splits a line into plain text and links, in order. */
export function linkSegments(line: string): Segment[] {
  const segments: Segment[] = [];
  let at = 0;
  for (const m of line.matchAll(LINK)) {
    if (m.index > at) segments.push({ text: line.slice(at, m.index) });
    segments.push({ text: m[1], href: m[2] });
    at = m.index + m[0].length;
  }
  if (at < line.length) segments.push({ text: line.slice(at) });
  return segments;
}

/** The line as it reads, without link addresses. */
export function plainText(line: string): string {
  return line.replace(LINK, '$1');
}

/** True when the line has something that looks like a link but isn't `[text](https://…)`. */
export function hasBrokenLink(line: string): boolean {
  return /\[[^\]]*\]\s*\(/.test(line.replace(LINK, ''));
}
