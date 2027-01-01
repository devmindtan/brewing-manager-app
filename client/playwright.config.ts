import { defineConfig, devices } from "@playwright/test";

// Kiểm thử giao diện chạy trên app đang chạy (mặc định vite dev ở cổng 5173 +
// API ở 8080 + database local đã seed). Xem docs/WORKFLOW.md.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: process.env.E2E_BASE_URL || "http://localhost:5173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
