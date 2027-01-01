import { expect, type Page } from "@playwright/test";

export const USERNAME = process.env.E2E_USERNAME || "admin";
export const PASSWORD = process.env.E2E_PASSWORD || "admin123";

export async function login(page: Page) {
  await page.goto("/login");
  await page.getByPlaceholder("Nhập tên đăng nhập").fill(USERNAME);
  await page.getByPlaceholder("Nhập mật khẩu").fill(PASSWORD);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await expect(page).not.toHaveURL(/\/login/);
}

// Gom lỗi console và API >= 400 trong lúc test chạy.
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    if (r.url().includes("/api/") && r.status() >= 400)
      errors.push(`api ${r.status()}: ${r.url()}`);
  });
  return errors;
}
