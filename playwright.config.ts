import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright configuration — visual capture and regression checks only.
 *
 * Constraints: 8 GB RAM, so a single worker and one browser engine (Chromium).
 * Screenshots are captured for every test and written to `test-results/`;
 * the HTML report is written to `playwright-report/` (both gitignored).
 *
 * Start the site with `npm run dev` (or serve the static export) and set
 * PLAYWRIGHT_BASE_URL if it is not running on http://127.0.0.1:3000.
 */
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./test-results",

  /* One browser at a time, deterministic ordering. */
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: !!process.env.CI,

  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],

  use: {
    baseURL,
    browserName: "chromium",
    screenshot: "on",
    video: "off",
    trace: "off",
  },

  /* Serve the existing static export (no application code changes). */
  webServer: {
    command: "python3 -m http.server 3000 --directory out",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },

  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
      },
    },
  ],
});
