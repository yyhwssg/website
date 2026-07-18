import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 4,
  use: { baseURL: "http://127.0.0.1:3100", trace: "retain-on-failure" },
  webServer: { command: "node node_modules/next/dist/bin/next dev -p 3100", url: "http://127.0.0.1:3100/de", reuseExistingServer: false, timeout: 120000 },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }]
});
