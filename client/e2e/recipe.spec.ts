import { expect, test, type Page } from "@playwright/test";
import { login } from "./helpers";

const API = process.env.E2E_API_URL || "http://localhost:8080";

// Tạo sẵn nhà cung cấp + nguyên liệu qua API, dùng token của phiên đăng nhập.
async function seedIngredient(page: Page, name: string) {
  const token = await page.evaluate(() => localStorage.getItem("token"));
  const headers = { Authorization: `Bearer ${token}` };
  const s = await page.request.post(`${API}/api/supplier`, {
    headers,
    data: { name: `NCC ${name}`, contactName: "Hương", phone: "0912345678" },
  });
  expect(s.ok()).toBeTruthy();
  const res = await page.request.post(`${API}/api/ingredient`, {
    headers,
    data: {
      name, type: "Malt", unit: "kg", quantity: 100, lowStockThreshold: 5,
      supplierId: (await s.json()).data.id, lastImportDate: "2027-01-01",
    },
  });
  expect(res.ok()).toBeTruthy();
}

test("thêm công thức rồi sửa: nguyên liệu, bước, ghi chú đều được lưu", async ({ page }) => {
  test.setTimeout(60_000);
  const stamp = Date.now();
  const ingName = `Malt e2e ${stamp}`;
  const recipeName = `Công thức e2e ${stamp}`;
  await login(page);
  await seedIngredient(page, ingName);
  await page.goto("/recipes");

  // Thêm
  await page.getByRole("button", { name: "Thêm công thức" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Thêm công thức" }).click();
  await expect(page.getByText("Nhập tên công thức")).toBeVisible();

  await dialog.getByLabel("Tên công thức", { exact: true }).fill(recipeName);
  await dialog.getByLabel("Ghi chú", { exact: true }).fill("Ghi chú ban đầu");
  await dialog.getByRole("button", { name: "Thêm nguyên liệu" }).click();
  await dialog.getByLabel("Nguyên liệu dòng 1", { exact: true }).click();
  await page.getByRole("option", { name: ingName }).click();
  await dialog.getByLabel("Lượng cần dòng 1").fill("6");
  await expect(dialog.getByRole("cell", { name: "kg" })).toBeVisible();

  await dialog.getByLabel("Mô tả bước").fill("Ngâm malt");
  await dialog.getByLabel("Thời gian (phút)").fill("90");
  await expect(dialog.getByText("= 1 giờ 30 phút")).toBeVisible();
  await dialog.getByRole("button", { name: "Thêm bước" }).click();
  await dialog.getByLabel("Mô tả bước").fill("Đun sôi");
  await dialog.getByLabel("Thời gian (phút)").fill("60");
  await dialog.getByRole("button", { name: "Thêm bước" }).click();
  await expect(dialog.getByText("Bước 2", { exact: true })).toBeVisible();

  const created = page.waitForResponse(
    (r) => r.url().endsWith("/api/recipe") && r.request().method() === "POST"
  );
  await dialog.getByRole("button", { name: "Thêm công thức" }).click();
  expect((await created).status()).toBe(200);
  await expect(dialog).toBeHidden();

  const row = page.getByRole("row", { name: new RegExp(recipeName) });
  await expect(row).toContainText("Ghi chú ban đầu");

  // Sửa: đổi ghi chú, lượng, bỏ bước cuối
  await row.getByRole("button", { name: "Chi tiết" }).click();
  await page.getByRole("button", { name: "Chỉnh sửa" }).click();
  const edit = page.getByRole("dialog", { name: "Sửa công thức" });
  await expect(edit.getByLabel("Ghi chú", { exact: true })).toHaveValue("Ghi chú ban đầu");

  await edit.getByRole("button", { name: "Lưu thay đổi" }).click();
  await expect(page.getByText("Không có thay đổi nào để lưu")).toBeVisible();

  await edit.getByLabel("Ghi chú", { exact: true }).fill("Ghi chú đã sửa");
  await edit.getByLabel("Lượng cần dòng 1").fill("7.5");
  await edit.getByRole("button", { name: "Bỏ bước cuối" }).click();
  await expect(edit.getByText("Bước 2", { exact: true })).toHaveCount(0);
  const updated = page.waitForResponse(
    (r) => /\/api\/recipe\/\d+$/.test(r.url()) && r.request().method() === "PUT"
  );
  await edit.getByRole("button", { name: "Lưu thay đổi" }).click();
  expect((await updated).status()).toBe(200);

  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.getByRole("row", { name: new RegExp(recipeName) })).toContainText("Ghi chú đã sửa");
});
