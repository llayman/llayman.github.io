/* Shared by every direction mockup: real sample content, the mockup toolbar, and
   the publication filter behaviour. Each direction supplies its own markup and CSS. */

// Eight real entries from publications.bib (73 in total). Fields that are missing
// here are missing in the file too, so every direction has to cope with the gaps.
const PUBS = [
  { key: 'Layman2025', year: 2025, type: 'conf',
    title: 'Topic Difficulty in a Python Data Structures Course: Student Perceptions and Performance',
    authors: ['Lucas Layman', 'Toni Pence', 'Sridhar Narayan'],
    venue: 'Proc. 2025 ACM Southeast Conference (ACMSE 2025)', pages: '162–170' },
  { key: 'Layman2024', year: 2024, type: 'journal',
    title: 'Generative AI and the Future of Software Testing – A Virtual Roundtable',
    authors: ['Lucas Layman', 'Ron Vetter'], venue: 'IEEE Computer', pages: '27–32' },
  { key: 'Monschein2024', year: 2024, type: 'conf',
    title: 'Designing, Implementing, and Evaluating a Municipal Water Quality Dashboard',
    authors: ['Carson Monschein', 'Lucas Layman'], venue: 'Proc. IEEE SoutheastCon 2024', pages: '113–118',
    doi: '10.1109/SoutheastCon52093.2024.10500297' },
  { key: 'Layman2023', year: 2023, type: 'conf',
    title: 'A Controlled Experiment on the Impact of Intrusion Detection False Alarm Rate on Analyst Performance',
    authors: ['Lucas Layman', 'William Roden'],
    venue: 'Proc. Human Factors and Ergonomics Society 67th Int’l Meeting', pages: '220–225',
    doi: '10.1177/21695067231192573', arxiv: '2307.07023' },
  { key: 'Dodson2022', year: 2023, type: 'journal',
    title: 'Interdisciplinary Collaboration among Nursing and Computer Science to Refine a Pharmacogenetics Clinical Decision Support Tool via Mobile Application',
    authors: ['Crystal Heath Dodson', 'Lucas Layman'], venue: 'Computers, Informatics, Nursing', pages: '442–448',
    doi: '10.1097/CIN.0000000000000960' },
  { key: 'Layman2020', year: 2020, type: 'conf',
    title: 'Toward Predicting Success and Failure in CS2: A Mixed-Method Analysis',
    authors: ['Lucas Layman', 'Yang Song', 'Curry Guinn'],
    venue: 'Proc. 2020 ACM Southeast Conference (ACMSE 2020)', arxiv: '2002.11813',
    abstract: 'Factors driving success and failure in CS1 are the subject of much study but less so for CS2. This paper investigates the transition from CS1 to CS2 in search of leading indicators of success in CS2. Both CS1 and CS2 at the University of North Carolina Wilmington (UNCW) are taught in Python with annual enrollments of 300 and 150 respectively. …' },
  { key: 'Roden2020', year: 2020, type: 'conf',
    title: 'Cry Wolf: Toward an Experimentation Platform and Dataset for Human Factors in Cyber Security Analysis',
    authors: ['William Roden', 'Lucas Layman'], venue: 'Proc. 2020 ACM Southeast Conference (ACMSE 2020)',
    pages: '264–267', doi: '10.1145/3374135.3385301', arxiv: '2002.10530' },
  { key: 'Roden2019a', year: 2019, type: 'other',
    title: 'The Cry Wolf IDS Simulator – An environment for conducting controlled experiments of cyber security analysis tasks',
    authors: ['William Roden', 'Lucas Layman'], venue: 'GitHub', url: 'https://uncw-hfcs.github.io/ids-simulator/' },
];

// Entries per year in publications.bib; sums to 73.
const YEARS = [[2003, 2], [2004, 7], [2005, 5], [2006, 6], [2007, 6], [2008, 6], [2009, 2], [2010, 5], [2011, 2],
  [2012, 1], [2013, 5], [2014, 3], [2015, 3], [2016, 3], [2017, 1], [2018, 0], [2019, 3], [2020, 4], [2021, 0],
  [2022, 3], [2023, 3], [2024, 2], [2025, 1]];

const TYPE_LABEL = { conf: 'Conference', journal: 'Journal', other: 'Software & other' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const authorsHTML = p => p.authors.map(a => a === 'Lucas Layman' ? `<strong>${a}</strong>` : esc(a)).join(', ');

function bibtex(p) {
  const kind = { conf: 'inproceedings', journal: 'article', other: 'misc' }[p.type];
  const venueField = { conf: 'booktitle', journal: 'journal', other: 'howpublished' }[p.type];
  const rows = [['title', p.title], ['author', p.authors.join(' and ')], [venueField, p.venue], ['year', p.year],
    ['pages', p.pages], ['doi', p.doi]].filter(r => r[1]);
  return `@${kind}{${p.key},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}

// Link row for one entry. Only the links the entry really has are shown.
function linksHTML(p) {
  const out = [];
  if (p.doi) out.push(`<a class="lnk" href="https://doi.org/${esc(p.doi)}">DOI<span class="vh"> for ${esc(p.title)}</span></a>`);
  if (p.arxiv) out.push(`<a class="lnk" href="https://arxiv.org/abs/${esc(p.arxiv)}">arXiv<span class="vh"> preprint of ${esc(p.title)}</span></a>`);
  if (p.url) out.push(`<a class="lnk" href="${esc(p.url)}">Project site<span class="vh"> for ${esc(p.title)}</span></a>`);
  out.push(`<button class="lnk" type="button" data-bib="${esc(p.key)}">Copy BibTeX<span class="vh"> for ${esc(p.title)}</span></button>`);
  return out.join('');
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = Object.assign(document.createElement('textarea'), { value: text });
  document.body.append(ta); ta.select();
  try { document.execCommand('copy'); } finally { ta.remove(); }
  return Promise.resolve();
}

// "Copy BibTeX" buttons inside a list of entries.
function bindBibCopy(list) {
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-bib]');
    if (!b) return;
    copyText(bibtex(PUBS.find(p => p.key === b.dataset.bib))).then(() => {
      const label = b.firstChild; const old = label.textContent;
      label.textContent = 'Copied';
      setTimeout(() => { label.textContent = old; }, 1600);
    });
  });
}

// Toolbar: viewport, state and theme switches. Sets data-* attributes on #frame.
function initChrome(dir) {
  const frame = $('#frame');
  const groups = [
    ['viewport', 'View', [['desktop', 'Desktop'], ['mobile', 'Mobile']]],
    ['state', 'Content', [['typical', 'Typical'], ['edge', 'Edge cases']]],
    ['theme', 'Theme', [['light', 'Light'], ['dark', 'Dark']]],
  ];
  (dir.groups || []).forEach(g => groups.push(g));
  const defaults = { viewport: 'desktop', state: 'typical', theme: dir.theme || 'light' };
  (dir.groups || []).forEach(([key, , opts]) => { defaults[key] = opts[0][0]; });
  // ?viewport=mobile&state=edge&theme=light in the URL overrides the starting switches.
  new URLSearchParams(location.search).forEach((v, k) => { if (k in defaults) defaults[k] = v; });
  const bar = document.createElement('div');
  bar.className = 'mk';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Mockup controls');
  bar.innerHTML = `<div class="mk__id"><strong>${esc(dir.name)}</strong><span>${esc(dir.summary)}</span></div>` +
    groups.map(([key, label, opts]) => `<div class="mk__grp" role="group" aria-label="${label}"><span class="mk__lbl">${label}</span>` +
      opts.map(([v, t]) => `<button type="button" data-set="${key}" data-val="${v}">${t}</button>`).join('') + '</div>').join('') +
    `<p class="mk__note">${esc(dir.note)}</p>`;
  document.body.prepend(bar);
  const apply = (key, val) => {
    frame.dataset[key] = val;
    $$(`[data-set="${key}"]`, bar).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.val === val)));
    document.dispatchEvent(new CustomEvent('mk:' + key, { detail: val }));
  };
  bar.addEventListener('click', e => { const b = e.target.closest('[data-set]'); if (b) apply(b.dataset.set, b.dataset.val); });
  window.mkSet = apply;
  Object.entries(defaults).forEach(([k, v]) => apply(k, v));
  // Carry the current switches along when a link goes to another mockup page.
  frame.addEventListener('click', e => {
    const a = e.target.closest('a[href$=".html"]');
    if (!a) return;
    e.preventDefault();
    const keep = Object.keys(defaults).filter(k => k !== 'state').map(k => `${k}=${frame.dataset[k]}`).join('&');
    location.href = a.getAttribute('href') + '?' + keep;
  });
}

// Publication list: type chips, text search, empty state, BibTeX copy.
// Expects #pub-list, #pub-q, #pub-status, #pub-empty and [data-filter] buttons.
function initPubs({ render }) {
  const list = $('#pub-list'), q = $('#pub-q'), status = $('#pub-status'), empty = $('#pub-empty');
  const chips = $$('[data-filter]');
  let type = 'all';
  const draw = () => {
    const term = q.value.trim().toLowerCase();
    const rows = PUBS.filter(p => (type === 'all' || p.type === type) &&
      (!term || [p.title, p.authors.join(' '), p.venue, p.year].join(' ').toLowerCase().includes(term)));
    list.innerHTML = rows.map((p, i) => render(p, i, rows)).join('');
    empty.hidden = rows.length > 0;
    list.hidden = rows.length === 0;
    status.textContent = rows.length
      ? `Showing ${rows.length} of ${PUBS.length} sample entries. The full list has 73.`
      : 'No publications match.';
  };
  chips.forEach(c => c.addEventListener('click', () => {
    type = c.dataset.filter;
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    draw();
  }));
  q.addEventListener('input', draw);
  $$('[data-clear]').forEach(b => b.addEventListener('click', () => { q.value = ''; chips[0].click(); q.focus(); }));
  bindBibCopy(list);
  // "Edge cases" shows the empty state by searching for something that is not there.
  document.addEventListener('mk:state', e => { q.value = e.detail === 'edge' ? 'quantum' : ''; draw(); });
  draw();
}

// ?audit=1 appends a machine-readable layout check: horizontal overflow, and
// interactive targets smaller than 44px (mobile) or 24px (desktop).
window.addEventListener('load', () => {
  const params = new URLSearchParams(location.search);
  if (!params.has('audit')) return;
  // ?width=320 forces the frame to an exact width, for reflow checks.
  if (params.has('width')) $('#frame').style.width = params.get('width') + 'px';
  document.fonts.ready.then(() => {
    const frame = $('#frame'), fr = frame.getBoundingClientRect();
    const min = frame.dataset.viewport === 'mobile' ? 44 : 24;
    const wide = $$('*', frame).filter(e => e.getClientRects().length && e.getBoundingClientRect().right > fr.right + 1)
      .map(e => e.tagName + '.' + e.className);
    const small = $$('a, button, input, summary', frame).filter(e => e.getClientRects().length).map(e => {
      const r = e.getBoundingClientRect();
      const inline = getComputedStyle(e).display === 'inline' && e.closest('p');
      return (r.height < min - 0.5 && !inline) || (r.width < 24 && !inline)
        ? `${e.tagName}.${e.className} "${e.textContent.trim().slice(0, 24)}" ${Math.round(r.width)}x${Math.round(r.height)}` : null;
    }).filter(Boolean);
    const pre = Object.assign(document.createElement('pre'), { id: 'audit' });
    pre.textContent = JSON.stringify({ viewport: frame.dataset.viewport, frameWidth: Math.round(fr.width),
      overflow: frame.scrollWidth > frame.clientWidth, wide: [...new Set(wide)], small: [...new Set(small)] });
    document.body.append(pre);
  });
});
