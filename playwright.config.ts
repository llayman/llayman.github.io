import { defineConfig, devices } from '@playwright/test';

// Accessibility checks over the built site in dist/. `pnpm check` builds first.
// Port 4399, not Astro's 4321, so a running `astro dev` is never reused by mistake.
const port = 4399;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'tests',
  forbidOnly: isCI,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // --ignore-lock keeps astro preview in the foreground when an AI agent runs it.
    command: `pnpm exec astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: !isCI,
    timeout: 60_000,
  },
});
