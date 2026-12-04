// Reads publications.bib into typed records for the Publications page.
//
// The reader is a small brace-depth scanner rather than a library: the page
// needs each record's exact source text (`raw`), which story 1.3 copies to the
// clipboard unchanged. It takes the file's text and touches no file system, so
// the build and `node --test` both call it the same way.

export type TypeGroup = 'conference' | 'journal' | 'other';

export interface Author {
  given: string;
  family: string;
  /** The site owner: family name Layman, given name starting with L. */
  bold: boolean;
}

export interface Link {
  label: string;
  href: string;
}

export interface Publication {
  key: string;
  /** The entry type as written, lower-cased: `inproceedings`, `misc`, ... */
  bibType: string;
  type: TypeGroup;
  year: number;
  month?: number;
  title: string;
  authors: Author[];
  venue?: string;
  pages?: string;
  /** Bare DOI, without any doi.org prefix. */
  doi?: string;
  /** Bare arXiv identifier, such as `2307.07023`. */
  arxiv?: string;
  /** A `url` that is neither a DOI nor arXiv address, when the rules show it. */
  other?: Link;
  /** A software or data project rather than a paper: a `misc` record with a project site.
      Its entry shows the project site, with no Google Scholar link and no Copy BibTeX. */
  software: boolean;
  abstract?: string;
  /** The record's exact text, from `@` to its closing brace. */
  raw: string;
  /** 1-based line of the record's `@` in the file. */
  line: number;
}

export const TYPE_LABEL: Record<TypeGroup, string> = {
  conference: 'Conference',
  journal: 'Journal',
  other: 'Software & other',
};

export class BibParseError extends Error {
  line: number;
  constructor(message: string, line: number) {
    super(`publications.bib line ${line}: ${message}`);
    this.name = 'BibParseError';
    this.line = line;
  }
}

/** One record as written, before any field is interpreted. */
export interface RawRecord {
  type: string;
  key: string;
  /** Field values with their outer delimiters removed, keyed by lower-case name. */
  fields: Map<string, string>;
  raw: string;
  line: number;
}

const SKIPPED_TYPES = new Set(['comment', 'preamble', 'string']);

function lineAt(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) line++;
  return line;
}

/** Index just past the brace that closes the one at `open`, or -1 if none does. */
function matchBrace(text: string, open: number): number {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    const c = text[i];
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

/** Splits the file into records. Text between records is ignored, except stray braces. */
export function readRecords(text: string): RawRecord[] {
  const records: RawRecord[] = [];
  let i = 0;
  let previousLine = 0;
  while (i < text.length) {
    const at = text.indexOf('@', i);
    const between = text.slice(i, at === -1 ? text.length : at);
    if (/[{}]/.test(between)) {
      const where = i + between.search(/[{}]/);
      throw previousLine
        ? new BibParseError(`unbalanced braces in the record that starts on line ${previousLine}`, previousLine)
        : new BibParseError('a brace outside any record', lineAt(text, where));
    }
    if (at === -1) break;
    const line = lineAt(text, at);
    const head = /^@\s*([A-Za-z]+)\s*\{/.exec(text.slice(at));
    if (!head) {
      // A lone "@" between records is comment text, as in BibTeX.
      i = at + 1;
      continue;
    }
    const type = head[1].toLowerCase();
    const open = at + head[0].length - 1;
    const end = matchBrace(text, open);
    if (end === -1) throw new BibParseError('unbalanced braces: the record is never closed', line);
    previousLine = line;
    i = end;
    if (SKIPPED_TYPES.has(type)) continue;
    const raw = text.slice(at, end);
    const { key, fields } = parseBody(text.slice(open + 1, end - 1), line);
    records.push({ type, key, fields, raw, line });
  }
  return records;
}

/** Parses `key, name = value, ...` from inside a record's outer braces. */
function parseBody(body: string, line: number): { key: string; fields: Map<string, string> } {
  const keyMatch = /^\s*([^\s,={}"]+)\s*(?:,|$)/.exec(body);
  if (!keyMatch) throw new BibParseError('the record has no key', line);
  const key = keyMatch[1];
  const fields = new Map<string, string>();
  let i = keyMatch[0].length;
  const error = (what: string) => new BibParseError(`${what} in record "${key}"`, line);
  const skipSpace = () => {
    while (i < body.length && /\s/.test(body[i])) i++;
  };
  for (;;) {
    skipSpace();
    if (i >= body.length) break;
    const nameMatch = /^[A-Za-z][\w:.+-]*/.exec(body.slice(i));
    if (!nameMatch) throw error('expected a field name');
    const name = nameMatch[0];
    i += name.length;
    skipSpace();
    if (body[i] !== '=') throw error(`expected "=" after "${name}"`);
    i++;
    const parts: string[] = [];
    for (;;) {
      skipSpace();
      const c = body[i];
      if (c === '{') {
        const end = matchBrace(body, i);
        if (end === -1) throw error(`unbalanced braces in "${name}"`);
        parts.push(body.slice(i + 1, end - 1));
        i = end;
      } else if (c === '"') {
        let depth = 0;
        let j = i + 1;
        for (; j < body.length; j++) {
          if (body[j] === '{') depth++;
          else if (body[j] === '}') depth--;
          else if (body[j] === '"' && depth === 0) break;
        }
        if (j >= body.length) throw error(`unclosed quote in "${name}"`);
        parts.push(body.slice(i + 1, j));
        i = j + 1;
      } else {
        const bare = /^[^\s,#{}"]+/.exec(body.slice(i));
        if (!bare) throw error(`expected a value for "${name}"`);
        parts.push(bareValue(bare[0]));
        i += bare[0].length;
      }
      skipSpace();
      if (body[i] !== '#') break;
      i++;
    }
    // A repeated field keeps its first value, as BibTeX does.
    const fieldName = name.toLowerCase();
    if (!fields.has(fieldName)) fields.set(fieldName, parts.join(''));
    skipSpace();
    if (i >= body.length) break;
    if (body[i] !== ',') throw error(`expected "," after "${name}"`);
    i++;
  }
  return { key, fields };
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Bare values are numbers or the standard month macros. */
function bareValue(word: string): string {
  const month = MONTHS.indexOf(word.toLowerCase());
  return month === -1 ? word : String(month + 1);
}

// ── LaTeX to text ──

const ACCENTS: Record<string, string> = {
  '"': '̈', "'": '́', '`': '̀', '^': '̂', '~': '̃', '=': '̄',
  '.': '̇', u: '̆', v: '̌', H: '̋', c: '̧', k: '̨', r: '̊', d: '̣', b: '̱',
};

const SYMBOLS: Record<string, string> = {
  textcopyright: '©', copyright: '©', textregistered: '®', texttrademark: '™',
  textendash: '–', textemdash: '—', ldots: '…', dots: '…', textellipsis: '…',
  textquoteleft: '‘', textquoteright: '’', textquotedblleft: '“', textquotedblright: '”',
  ss: 'ß', o: 'ø', O: 'Ø', ae: 'æ', AE: 'Æ', oe: 'œ', OE: 'Œ', aa: 'å', AA: 'Å', l: 'ł', L: 'Ł', i: 'ı', j: 'ȷ',
  textasciitilde: '~', textbackslash: '\\', textunderscore: '_', textbar: '|', S: '§', P: '¶',
};

/** Turns a BibTeX value into display text: escapes resolved, braces removed, dashes set. */
export function latexToText(value: string): string {
  let s = value;
  // Escaped characters: \& \% \$ \# \_ \{ \}
  s = s.replace(/\\([&%$#_{}])/g, (_, ch: string) => `\u0000${ch === '{' ? 'L' : ch === '}' ? 'R' : ch}`);
  // Accents: \"{u}, \"u, {\"u}, \c{c}, \v s
  s = s.replace(/\\(["'`^~=.])\s*(?:\{\s*(\\?[A-Za-z])\s*\}|(\\?[A-Za-z]))/g, (_, a: string, b?: string, c?: string) =>
    accent(a, (b ?? c) as string));
  s = s.replace(/\\([uvHckrdb])(?:\s*\{\s*(\\?[A-Za-z])\s*\}|\s+(\\?[A-Za-z])(?![A-Za-z]))/g, (_, a: string, b?: string, c?: string) =>
    accent(a, (b ?? c) as string));
  // An unescaped tilde is a non-breaking space.
  s = s.replace(/~/g, ' ');
  s = s.replace(/---/g, '—').replace(/--/g, '–');
  // Named symbols: {\textcopyright}, \ss{}, \o
  s = s.replace(/\\([A-Za-z]+)(?:\{\})?/g, (whole, name: string) => (name in SYMBOLS ? SYMBOLS[name] : whole));
  // Any other command keeps its argument text and drops the command.
  s = s.replace(/\\[A-Za-z]+\*?\s*/g, '');
  s = s.replace(/\\(.)/g, '$1');
  s = s.replace(/[{}]/g, '');
  s = s.replace(/\u0000([&%$#_LR])/g, (_, ch: string) => (ch === 'L' ? '{' : ch === 'R' ? '}' : ch));
  return s.replace(/\s+/g, ' ').trim().normalize('NFC');
}

function accent(mark: string, letter: string): string {
  const base = letter === '\\i' ? 'i' : letter === '\\j' ? 'j' : letter;
  return base + ACCENTS[mark];
}

// ── names ──

/** Splits on " and " at brace depth 0. */
function splitTopLevel(value: string, separator: RegExp): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (depth === 0) {
      const m = separator.exec(value.slice(i));
      if (m && m.index === 0) {
        out.push(value.slice(start, i));
        i += m[0].length - 1;
        start = i + 1;
      }
    }
  }
  out.push(value.slice(start));
  return out.map((p) => p.trim()).filter(Boolean);
}

export function parseAuthors(value: string): Author[] {
  return splitTopLevel(value, /^\s+and\s+/i).map(parseName);
}

function parseName(name: string): Author {
  const parts = splitTopLevel(name, /^,/);
  let given: string;
  let family: string;
  if (parts.length === 1) {
    const words = splitTopLevel(parts[0], /^\s+/);
    // A single braced group is a corporate name: the family part alone.
    family = words.pop() ?? '';
    given = words.join(' ');
  } else if (parts.length === 2) {
    family = parts[0];
    given = parts[1];
  } else {
    // "von Last, Jr, First"
    family = `${parts[0]}, ${parts[1]}`;
    given = parts.slice(2).join(' ');
  }
  given = latexToText(given);
  family = latexToText(family);
  return { given, family, bold: family === 'Layman' && given.startsWith('L') };
}

export function authorName(a: Author): string {
  return a.given ? `${a.given} ${a.family}` : a.family;
}

// ── links ──

function hostOf(url: string): string | undefined {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

const DOI_HOSTS = new Set(['doi.org', 'dx.doi.org']);

/** A DOI with any `https://doi.org/` or `doi:` prefix removed. */
export function bareDoi(value: string): string {
  return value.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i, '');
}

function doiFromUrl(url: string): string | undefined {
  const host = hostOf(url);
  if (!host || !DOI_HOSTS.has(host)) return undefined;
  return decodeURIComponent(new URL(url).pathname.slice(1)) || undefined;
}

function arxivFromUrl(url: string): string | undefined {
  const host = hostOf(url);
  if (host !== 'arxiv.org') return undefined;
  const m = /^\/(?:abs|pdf)\/(.+?)(?:v\d+)?(?:\.pdf)?$/.exec(new URL(url).pathname);
  return m ? m[1] : undefined;
}

export function doiHref(doi: string): string {
  return `https://doi.org/${doi}`;
}

export function arxivHref(id: string): string {
  return `https://arxiv.org/abs/${id}`;
}

/** A Google Scholar search for the exact title. Scholar has no public per-paper address to link instead. */
export function scholarHref(title: string): string {
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;
}

// ── records to publications ──

function typeGroup(bibType: string): TypeGroup {
  if (bibType === 'inproceedings') return 'conference';
  if (bibType === 'article') return 'journal';
  return 'other';
}

/** Page ranges get an en dash, whether written `162-170` or `162--170`. */
function formatPages(value: string): string {
  return latexToText(value.replace(/(\d)\s*-{1,2}\s*(\d)/g, '$1--$2'));
}

export function toPublication(record: RawRecord): Publication {
  const f = (name: string): string | undefined => {
    const v = record.fields.get(name)?.trim();
    return v ? v : undefined;
  };
  const text = (name: string): string | undefined => {
    const v = f(name);
    const t = v === undefined ? undefined : latexToText(v);
    return t ? t : undefined;
  };
  const yearText = f('year');
  const year = yearText ? Number.parseInt(yearText, 10) : Number.NaN;
  if (!Number.isFinite(year)) throw new BibParseError(`record "${record.key}" has no readable year`, record.line);
  const title = text('title');
  if (!title) throw new BibParseError(`record "${record.key}" has no title`, record.line);
  const monthText = f('month');
  const monthNumber = monthText ? Number.parseInt(bareValue(monthText), 10) : Number.NaN;
  const month = monthNumber >= 1 && monthNumber <= 12 ? monthNumber : undefined;

  const url = f('url');
  const doi = f('doi') ? bareDoi(f('doi') as string) : url ? doiFromUrl(url) : undefined;
  const arxiv = f('arxiv') ?? f('arxivid') ?? f('eprint') ?? (url ? arxivFromUrl(url) : undefined);

  let other: Link | undefined;
  if (url && !doiFromUrl(url) && !arxivFromUrl(url)) {
    if (record.type === 'misc') other = { label: 'Project site', href: url };
    else if (!doi) {
      const host = hostOf(url);
      if (host) other = { label: host, href: url };
    }
  }

  const authorsText = f('author');
  const pagesText = f('pages');
  return {
    key: record.key,
    bibType: record.type,
    type: typeGroup(record.type),
    year,
    month,
    title,
    authors: authorsText ? parseAuthors(authorsText) : [],
    venue: text('booktitle') ?? text('journal'),
    pages: pagesText ? formatPages(pagesText) || undefined : undefined,
    doi,
    arxiv,
    other,
    software: other?.label === 'Project site',
    abstract: text('abstract'),
    raw: record.raw,
    line: record.line,
  };
}

const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

/** Newest first: year, then month (undated after dated), then title A–Z. */
export function comparePublications(a: Publication, b: Publication): number {
  if (a.year !== b.year) return b.year - a.year;
  if (a.month !== b.month) {
    if (a.month === undefined) return 1;
    if (b.month === undefined) return -1;
    return b.month - a.month;
  }
  return collator.compare(a.title, b.title) || collator.compare(a.key, b.key);
}

/** Reads the whole file into sorted publications. Throws BibParseError on a bad record. */
export function parseBib(text: string): Publication[] {
  return readRecords(text).map(toPublication).sort(comparePublications);
}
