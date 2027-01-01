import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("tạo nhà cung cấp qua form", async ({ page }) => {
  const name = `Công ty Hoa Bia ${Date.now()}`;
  await login(page);
  await page.goto("/suppliers");
  await page.getByRole("button", { name: "Thêm" }).first().click();
  const dialog = page.getByRole("dialog");

  // Bỏ trống -> cảnh báo, không gửi
  await dialog.getByRole("button", { name: "Thêm" }).click();
  await expect(page.getByText("Vui lòng điền đầy đủ thông tin")).toBeVisible();

  await dialog.getByPlaceholder(/Công ty TNHH/).fill(name);
  await dialog.getByPlaceholder("VD: Nguyễn Văn An").fill("Lê Thị Hương");
  await dialog.getByPlaceholder("VD: 0909123456").fill("0912345678");
  const created = page.waitForResponse(
    (r) => r.url().endsWith("/api/supplier") && r.request().method() === "POST"
  );
  await dialog.getByRole("button", { name: "Thêm" }).click();
  expect((await created).status()).toBe(200);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("cell", { name })).toBeVisible();
});
