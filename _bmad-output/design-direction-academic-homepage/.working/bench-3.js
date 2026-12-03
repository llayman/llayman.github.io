/* Bench round 3: what the three pages share on top of shared.js. */

// Starts the mockup toolbar with the visitor's system theme, and wires the site's
// own theme button in the top bar to the same switch.
function benchInit(dir) {
  const btn = $('#theme-toggle');
  document.addEventListener('mk:theme', e => { btn.textContent = e.detail === 'dark' ? 'Light theme' : 'Dark theme'; });
  btn.addEventListener('click', () => mkSet('theme', $('#frame').dataset.theme === 'dark' ? 'light' : 'dark'));
  initChrome({
    theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    groups: [['accent', 'Accent', [['amber', 'Amber'], ['teal', 'Teal'], ['red', 'Red'], ['blue', 'Blue']]]],
    ...dir,
  });
}
