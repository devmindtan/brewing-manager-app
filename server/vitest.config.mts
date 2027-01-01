import { defineConfig } from "vitest/config";

// Test chạy trên database RIÊNG (mặc định brewing_manager_test trên Postgres local).
// CI đặt TEST_DATABASE_URL trỏ tới Postgres của GitHub Actions.
const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ||
  "postgresql://brewing:brewing@localhost:5433/brewing_manager_test?schema=public";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: ["tests/globalSetup.ts"],
    // Các file test dùng chung một database -> chạy lần lượt.
    fileParallelism: false,
    env: {
      DATABASE_URL: TEST_DATABASE_URL,
      JWT_SECRET: "test-secret-not-for-production",
      DEVICE_API_KEY: "test-device-key",
      CORS_ORIGINS: "http://localhost:5173",
    },
  },
});
