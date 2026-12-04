// The home page's selected publications, named by BibTeX key in selected-publications.yaml.
import { comparePublications, type Publication } from './bib.ts';

/** The selected records, newest first. Throws, naming the file and key, when a key is not in publications.bib. */
export function pickSelected(pubs: Publication[], keys: string[]): Publication[] {
  const byKey = new Map(pubs.map((p) => [p.key, p]));
  return keys
    .map((key) => {
      const pub = byKey.get(key);
      if (!pub) throw new Error(`selected-publications.yaml: id: "${key}" is not a key in publications.bib`);
      return pub;
    })
    .sort(comparePublications);
}
