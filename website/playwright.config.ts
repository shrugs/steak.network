import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4304", screenshot: "on" },
  webServer: { command: "bun run build && bun run preview --port 4304 --strictPort", port: 4304 },
});
