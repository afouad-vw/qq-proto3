import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";
// Runs against the production build, in Google Chrome where it is installed (as on GitHub's Ubuntu runners),
// otherwise in Playwright's own Chromium. PLAYWRIGHT_CHROME overrides the path.
// The visual snapshots were recorded on Linux Chrome; CI runs every check except the pixel comparison
// (`npm run e2e:ci`), so a different machine's font rendering can never fail a deploy.
const exe = process.env.PLAYWRIGHT_CHROME ?? (existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined);
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" } },
  snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
  use: { baseURL: "http://localhost:3123", viewport: { width: 1360, height: 900 },
    launchOptions: { executablePath: exe, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } },
  webServer: { command: "npx next start -p 3123", env: { ADMIN_INTAKE_URL: "http://localhost:3123/api/mock-intake", MOCK_INTAKE: "true" }, url: "http://localhost:3123/status", reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
