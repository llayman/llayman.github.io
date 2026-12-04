// Serves the repository's publications.bib, unchanged, at /publications.bib.
// It imports the file the same way the Publications page does, so both always use the same file.
import type { APIRoute } from 'astro';
import bibText from '../../publications.bib?raw';

export const GET: APIRoute = () =>
  new Response(bibText, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
