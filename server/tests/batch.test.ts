import { beforeEach, describe, expect, it, vi, afterEach } from "vitest";
import { api, loginAs, resetDb } from "./helpers";
import { prisma } from "../lib/prisma";
import { getBatchStatus } from "../services/crud/CRUD_batch_service";

let token: string;
const auth = () => ({ Authorization: `Bearer ${token}` });

// Dựng sẵn: 1 nguyên liệu (50 kg), 1 công thức 2 bước (30 + 45 phút, 6 kg cho 60 lít).
async function seedRecipe() {
  const supplier = await prisma.supplier.create({
    data: { name: "Malt Đà Lạt", contactName: "Hương", phone: "0912345678" },
  });
  const ing = await prisma.ingredient.create({
    data: {
      name: "Malt Pilsner", type: "Malt", unit: "kg", quantity: 50,
      lowStockThreshold: 5, supplierId: supplier.id, lastImportDate: new Date("2027-01-01"),
    },
  });
  const admin = await prisma.user.findUniqueOrThrow({ where: { username: "admin" } });
  const recipe = await prisma.recipe.create({
    data: {
      name: "Pilsner", createdById: admin.id,
      recipeIngredients: { create: [{ ingredientId: ing.id, amountNeeded: 6 }] },
      steps: {
        create: [
          { stepOrder: 2, name: "Lên men", durationMinutes: 45 },
          { stepOrder: 1, name: "Nấu", durationMinutes: 30 },
        ],
      },
    },
  });
  return { ing, recipe };
}

const createBatch = (recipeId: number, volume = "30") =>
  api().post("/api/batch").set(auth()).send({ beerName: "Mẻ Pilsner", volume, recipeId });

beforeEach(async () => {
  await resetDb();
  token = await loginAs();
});

describe("getBatchStatus", () => {
  const at = (min: number) => new Date(Date.now() + min * 60_000);
  afterEach(() => vi.useRealTimers());

  it("huỷ được ưu tiên trước mọi bước", () => {
    expect(getBatchStatus([{ batchId: 1, recipeStepId: 1, stepOrder: 1, startedAt: at(-5), scheduledEndAt: at(5) }], true)).toBe("Đã hủy");
  });
  it("đang trong khoảng của bước nào thì báo bước đó", () => {
    const steps = [
      { batchId: 1, recipeStepId: 2, stepOrder: 2, startedAt: at(5), scheduledEndAt: at(20) },
      { batchId: 1, recipeStepId: 1, stepOrder: 1, startedAt: at(-5), scheduledEndAt: at(5) },
    ];
    expect(getBatchStatus(steps, false)).toBe("Đang thực hiện: Bước 1");
  });
  it("mọi bước đã qua thì hoàn thành; chưa bước nào có giờ thì chưa bắt đầu", () => {
    expect(getBatchStatus([{ batchId: 1, recipeStepId: 1, stepOrder: 1, startedAt: at(-30), scheduledEndAt: at(-10) }], false)).toBe("Đã hoàn thành");
    expect(getBatchStatus([{ batchId: 1, recipeStepId: 1, stepOrder: 1, startedAt: null, scheduledEndAt: null }], false)).toBe("Chưa bắt đầu");
  });
  it("bước đầu chưa tới giờ thì báo sắp tới", () => {
    expect(getBatchStatus([{ batchId: 1, recipeStepId: 1, stepOrder: 1, startedAt: at(10), scheduledEndAt: at(20) }], false)).toBe("Sắp tới: Bước 1");
  });
});

describe("tạo mẻ", () => {
  it("mã mẻ B<ddMMyy><số thứ tự trong ngày>, các bước xếp nối nhau theo thứ tự", async () => {
    const { recipe } = await seedRecipe();
    const first = await createBatch(recipe.id);
    const second = await createBatch(recipe.id);
    expect(first.status).toBe(201);
    expect(first.body.data.code).toMatch(/^B\d{6}01$/);
    expect(second.body.data.code).toMatch(/^B\d{6}02$/);
    expect(first.body.data.status).toBe("Đang thực hiện: Bước 1");

    const steps = await prisma.batchStep.findMany({
      where: { batchId: first.body.data.id }, orderBy: { stepOrder: "asc" },
    });
    expect(steps.map((s) => [s.stepOrder, s.name])).toEqual([[1, "Nấu"], [2, "Lên men"]]);
    const mins = (a: Date | null, b: Date | null) => (b!.getTime() - a!.getTime()) / 60_000;
    expect(mins(steps[0]!.startedAt, steps[0]!.scheduledEndAt)).toBe(30);
    expect(steps[1]!.startedAt!.getTime()).toBe(steps[0]!.scheduledEndAt!.getTime());
    expect(mins(steps[1]!.startedAt, steps[1]!.scheduledEndAt)).toBe(45);
  });

  it("ghi lượng đã dùng theo tỉ lệ thể tích và trả kèm giá, trạng thái nguyên liệu", async () => {
    const { ing, recipe } = await seedRecipe();
    await prisma.ingredientCostHistory.create({ data: { ingredientId: ing.id, cost: 12000 } });
    const res = await createBatch(recipe.id, "90");
    const bi = res.body.data.batchIngredients[0];
    expect(bi.amountUsed).toBeCloseTo(9);
    expect(bi.ingredient.cost).toBe(12000);
    expect(bi.ingredient.status).toBeTruthy();
    const after = await prisma.ingredient.findUniqueOrThrow({ where: { id: ing.id } });
    expect(after.quantity).toBeCloseTo(41);
  });

  it("nguyên liệu không đủ thì báo tên nguyên liệu", async () => {
    const { recipe } = await seedRecipe();
    const res = await createBatch(recipe.id, "600");
    expect(JSON.stringify(res.body)).toContain("Malt Pilsner");
    expect(await prisma.batch.count()).toBe(0);
  });
});

describe("đọc, sửa, huỷ mẻ", () => {
  it("danh sách, chi tiết, phân trang đều có trạng thái và đánh dấu công thức đã xoá", async () => {
    const { recipe } = await seedRecipe();
    const { body } = await createBatch(recipe.id);
    await prisma.recipe.update({ where: { id: recipe.id }, data: { isDeleted: true } });

    const list = await api().get("/api/batches").set(auth());
    expect(list.body.data[0].status).toBe("Đang thực hiện: Bước 1");
    expect(list.body.data[0].recipe.name).toBe("Pilsner (đã bị xóa)");

    const one = await api().get(`/api/batch/${body.data.id}`).set(auth());
    expect(one.body.data.recipeName).toBe("Pilsner (đã bị xóa)");
    expect(one.body.data.batchIngredients[0].ingredient.name).toBe("Malt Pilsner");
    expect(one.body.data.recipe.steps).toHaveLength(2);

    const page = await api().get("/api/pagination-batch?page=1&limit=5").set(auth());
    expect(JSON.stringify(page.body)).toContain("Pilsner (đã bị xóa)");
  });

  it("sửa tên, huỷ mẻ; mẻ đã huỷ báo trạng thái Đã hủy", async () => {
    const { recipe } = await seedRecipe();
    const { body } = await createBatch(recipe.id);
    const id = body.data.id;
    const upd = await api().put(`/api/batch/${id}`).set(auth()).send({ beerName: "Tên mới" });
    expect(upd.status).toBeLessThan(300);
    expect((await prisma.batch.findUniqueOrThrow({ where: { id } })).beerName).toBe("Tên mới");

    await api().put(`/api/batch-cancel/${id}`).set(auth());
    const one = await api().get(`/api/batch/${id}`).set(auth());
    expect(one.body.data.status).toBe("Đã hủy");
  });
});
