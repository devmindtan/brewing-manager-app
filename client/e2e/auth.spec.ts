import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("chưa đăng nhập thì bị đưa về trang đăng nhập", async ({ page }) => {
  await page.goto("/suppliers");
  await expect(page).toHaveURL(/\/login/);
});

test("token giả bị server từ chối thì tự đăng xuất", async ({ page }) => {
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const forged = [
    b64({ alg: "HS256", typ: "JWT" }),
    b64({ id: 1, username: "admin", role: "SUPER_ADMIN", phone: "0", exp: Math.floor(Date.now() / 1000) + 3600 }),
    "chu-ky-gia",
  ].join(".");
  await page.goto("/login");
  await page.evaluate((t) => localStorage.setItem("token", t), forged);
  await page.goto("/suppliers");
  await expect(page).toHaveURL(/\/login/);
  expect(await page.evaluate(() => localStorage.getItem("token"))).toBeNull();
});

test("đăng xuất xoá phiên", async ({ page }) => {
  await login(page);
  await page.getByRole("button", { name: /admin/i }).last().click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await page.goto("/suppliers");
  await expect(page).toHaveURL(/\/login/);
});
