import { execSync } from "node:child_process";

// Chạy một lần trước mọi test: tạo (hoặc làm trống) database test và áp dụng migration.
export default function setup() {
  const url =
    process.env.TEST_DATABASE_URL ||
    "postgresql://brewing:brewing@localhost:5433/brewing_manager_test?schema=public";
  const dbName = new URL(url).pathname.slice(1);
  if (!dbName.includes("test")) {
    throw new Error(
      `Từ chối chạy test trên database "${dbName}": tên database test phải chứa "test".`
    );
  }
  execSync("npx prisma migrate reset --force --skip-seed --skip-generate", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: url },
  });
}
