// Serves the repository's publications.bib, byte for byte, at /publications.bib.
// The build runs from the project root, where the file lives.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const bytes = await readFile(resolve(process.cwd(), 'publications.bib'));
  return new Response(bytes, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
