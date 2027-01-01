import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test.beforeEach(async ({ page }) => {
  await login(page);
});

test("đang tải thì hiện khung xám, tải xong thì hiện dữ liệu", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  await page.route("**/api/users", async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/users");
  await expect(page.getByTestId("row-loading").first()).toBeVisible();
  release();
  await expect(page.getByTestId("row-loading")).toHaveCount(0);
  await expect(page.getByRole("cell", { name: "admin", exact: true })).toBeVisible();
});

test("lỗi tải dữ liệu thì báo lỗi, bấm Thử lại thì tải lại được", async ({ page }) => {
  let fail = true;
  await page.route("**/api/suppliers", (route) =>
    fail ? route.fulfill({ status: 500, body: "{}" }) : route.continue()
  );
  await page.goto("/suppliers");
  await expect(page.getByRole("alert")).toContainText("Không tải được dữ liệu");
  fail = false;
  await page.getByRole("button", { name: "Thử lại" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("ô tìm kiếm lọc danh sách, không phân biệt dấu", async ({ page }) => {
  await page.goto("/users");
  const search = page.getByLabel("Tìm người dùng");
  await search.fill("ADMIN");
  await expect(page.getByRole("cell", { name: "admin", exact: true })).toBeVisible();
  await search.fill("khong-co-nguoi-nay");
  await expect(page.getByText("Không tìm thấy người dùng nào khớp")).toBeVisible();
});

test("tìm mẻ không khớp: kết quả giữ nguyên, không bị danh sách ghi đè", async ({ page }) => {
  await page.goto("/batchs");
  await page.getByLabel("Tìm mẻ").fill("qqxyz-khong-co");
  const empty = page.getByText("Không tìm thấy mẻ nào khớp");
  await expect(empty).toBeVisible();
  // Danh sách tự tải lại mỗi 10 giây; khi đang tìm thì không được ghi đè kết quả.
  await page.waitForTimeout(11_000);
  await expect(empty).toBeVisible();
});

test("trang mẻ không gọi API liên tục khi đứng yên", async ({ page }) => {
  await page.goto("/batchs");
  await page.waitForLoadState("networkidle");
  let count = 0;
  page.on("request", (r) => {
    if (r.url().includes("/api/")) count++;
  });
  await page.waitForTimeout(12_000);
  expect(count).toBeLessThanOrEqual(2);
});

test("thống kê mẻ: cảm biến chưa lắp hiện rõ, không để thẻ trống", async ({ page }) => {
  await page.goto("/dashboard-batch");
  await expect(page.getByText("Chưa kết nối cảm biến")).toBeVisible();
  await expect(page.getByText("Nhiệt độ nước")).toBeVisible();
});
