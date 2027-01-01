import { beforeEach, describe, expect, it } from "vitest";
import { api, loginAs, resetDb } from "./helpers";
import { prisma } from "../lib/prisma";

let token: string;
const auth = () => ({ Authorization: `Bearer ${token}` });

beforeEach(async () => {
  await resetDb();
  token = await loginAs();
});

async function createSupplier(name = "Công ty Malt Đà Lạt") {
  const res = await api()
    .post("/api/supplier")
    .set(auth())
    .send({ name, contactName: "Lê Thị Hương", phone: "0912345678" });
  expect(res.status).toBe(200);
  return res.body.data;
}

async function createIngredient(quantity = 50) {
  const supplier = await createSupplier();
  const res = await api().post("/api/ingredient").set(auth()).send({
    name: "Malt Pilsner",
    type: "Malt",
    unit: "kg",
    quantity,
    lowStockThreshold: 5,
    supplierId: supplier.id,
    lastImportDate: "2027-01-01",
  });
  expect(res.status).toBe(201);
  return res.body.data;
}

async function createRecipe(ingredientId: number, amountNeeded: number) {
  const res = await api()
    .post("/api/recipe")
    .set(auth())
    .send({
      name: "Pilsner chuẩn",
      createdById: 999, // giá trị giả mạo: server phải bỏ qua
      recipeIngredients: [{ ingredientId, amountNeeded }],
      steps: [{ stepOrder: 1, name: "Nấu", durationMinutes: 60 }],
    });
  expect(res.status).toBe(200);
  return res.body.data;
}

describe("nhà cung cấp", () => {
  it("lưu đúng tiếng Việt", async () => {
    const s = await createSupplier("Nhà cung cấp Hoa Bia Đà Lạt");
    expect(s.name).toBe("Nhà cung cấp Hoa Bia Đà Lạt");
  });

  it("dữ liệu sai trả 400 kèm thông điệp", async () => {
    const res = await api().post("/api/supplier").set(auth()).send({});
    expect(res.status).toBe(400);
    expect(res.body.message).toBeTruthy();
  });

  it("trùng tên không tạo thêm", async () => {
    await createSupplier();
    const res = await api()
      .post("/api/supplier")
      .set(auth())
      .send({ name: "Công ty Malt Đà Lạt", contactName: "Người khác", phone: "0987654321" });
    expect(res.body.message).toContain("đã tồn tại");
    expect(await prisma.supplier.count()).toBe(1);
  });
});

describe("nguyên liệu và nhập kho", () => {
  it("lỗi khoá ngoại trả 500 thay vì treo request", async () => {
    const res = await api().post("/api/ingredient").set(auth()).send({
      name: "Malt lạc",
      type: "Malt",
      unit: "kg",
      quantity: 1,
      lowStockThreshold: 1,
      supplierId: 9999,
      lastImportDate: "2027-01-01",
    });
    expect(res.status).toBe(500);
  });

  it("nhập kho cộng tồn kho và ghi đúng người nhập", async () => {
    const ing = await createIngredient(50);
    const res = await api()
      .post("/api/ingredient-imports")
      .set(auth())
      .send({ ingredientId: ing.id, amount: 10, totalCost: 100000, createdById: 999 });
    expect(res.status).toBe(200);

    const after = await prisma.ingredient.findUniqueOrThrow({ where: { id: ing.id } });
    expect(after.quantity).toBe(60);
    const imp = await prisma.ingredientImport.findFirstOrThrow();
    const admin = await prisma.user.findUniqueOrThrow({ where: { username: "admin" } });
    expect(imp.createdById).toBe(admin.id);
  });
});

describe("công thức và mẻ nấu", () => {
  it("người tạo công thức lấy từ token, không lấy từ body", async () => {
    const ing = await createIngredient();
    const recipe = await createRecipe(ing.id, 6);
    const admin = await prisma.user.findUniqueOrThrow({ where: { username: "admin" } });
    expect(recipe.createdById ?? recipe.createdBy?.id).toBe(admin.id);
  });

  it("tạo mẻ trừ nguyên liệu theo tỉ lệ thể tích (định mức cho 60 lít)", async () => {
    const ing = await createIngredient(50);
    const recipe = await createRecipe(ing.id, 6); // 6 kg cho 60 lít
    const res = await api()
      .post("/api/batch")
      .set(auth())
      .send({ beerName: "Mẻ Pilsner", volume: "30", recipeId: recipe.id });
    expect(res.status).toBe(201);

    const after = await prisma.ingredient.findUniqueOrThrow({ where: { id: ing.id } });
    expect(after.quantity).toBeCloseTo(47); // 50 - 6 * 30/60
    const batch = await prisma.batch.findFirstOrThrow();
    const admin = await prisma.user.findUniqueOrThrow({ where: { username: "admin" } });
    expect(batch.createdById).toBe(admin.id);
  });

  it("không đủ nguyên liệu thì không tạo mẻ và không trừ kho", async () => {
    const ing = await createIngredient(5);
    const recipe = await createRecipe(ing.id, 6);
    await api()
      .post("/api/batch")
      .set(auth())
      .send({ beerName: "Mẻ quá lớn", volume: "600", recipeId: recipe.id });

    expect(await prisma.batch.count()).toBe(0);
    const after = await prisma.ingredient.findUniqueOrThrow({ where: { id: ing.id } });
    expect(after.quantity).toBe(5);
  });
});
