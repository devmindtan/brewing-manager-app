import { expect, test } from "@playwright/test";
import { login, watchErrors } from "./helpers";

// Mỗi trang: tiêu đề hiển thị đúng, không lỗi console, không API lỗi.
const PAGES: [string, RegExp][] = [
  ["/", /Tổng quan kho/],
  ["/dashboard-batch", /Thống kê mẻ/],
  ["/ingredients", /nguyên liệu/i],
  ["/batchs", /Danh sách mẻ/],
  ["/recipes", /công thức/i],
  ["/suppliers", /Danh sách nhà cung cấp/],
  ["/product-types", /sản phẩm/i],
  ["/beer-products", /sản phẩm|lô/i],
  ["/activity-logs", /nhật k/i],
  ["/users", /người dùng/i],
  ["/settings", /cài đặt/i],
];

test("mở được mọi trang sau khi đăng nhập", async ({ page }) => {
  const errors = watchErrors(page);
  await login(page);
  for (const [path, title] of PAGES) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await expect(page.locator("main"), `trang ${path}`).toContainText(title);
  }
  expect(errors).toEqual([]);
});
