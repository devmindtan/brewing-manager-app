import { format } from "date-fns-tz";
import { prisma } from "../../../lib/prisma";
import { getIngredientStatus } from "../CRUD_ingredient_service";
import { getBatchStatus } from "./status";

// Định mức nguyên liệu trong công thức tính cho 60 lít.
const RECIPE_BASE_VOLUME = 60;

// Mã mẻ: B + ngày (giờ Việt Nam, ddMMyy) + số thứ tự trong ngày, 2 chữ số.
async function nextBatchCode() {
  const vnNow = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" })
  );
  const todayStart = new Date(vnNow);
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date(vnNow);
  todayEnd.setHours(23, 59, 59, 999);

  const countToday = await prisma.batch.count({
    where: { createdAt: { gte: todayStart, lte: todayEnd } },
  });
  return `B${format(vnNow, "ddMMyy")}${String(countToday + 1).padStart(2, "0")}`;
}

// Xếp các bước nối tiếp nhau, bắt đầu từ `start`.
export function planBatchSteps(
  batchId: number,
  recipeSteps: { id: number; stepOrder: number; name: string; durationMinutes: number }[],
  start = new Date()
) {
  let cursor = new Date(start);
  return recipeSteps.map((step) => {
    const startedAt = new Date(cursor);
    const scheduledEndAt = new Date(startedAt.getTime() + step.durationMinutes * 60 * 1000);
    cursor = scheduledEndAt;
    return {
      batchId,
      recipeStepId: step.id,
      stepOrder: step.stepOrder,
      name: step.name,
      startedAt,
      scheduledEndAt,
    };
  });
}

export const createBatch = async (
  beerName: string,
  volume: number,
  notes: string,
  recipeId: number,
  createdById: number
): Promise<{ message: string; data: any }> => {
  try {
    const newCode = await nextBatchCode();

    const recipe = await prisma.recipe.findUnique({
      where: { id: recipeId, isDeleted: false },
      include: { recipeIngredients: { include: { ingredient: true } } },
    });
    if (!recipe) {
      return { message: "Không có công thức đã chọn", data: [] };
    }

    const scaleRatio = volume / RECIPE_BASE_VOLUME;
    const usage = recipe.recipeIngredients
      .filter((ri) => ri.ingredient && !ri.ingredient.isDeleted)
      .map((ri) => ({ ...ri, amountToUse: ri.amountNeeded * scaleRatio }));

    if (usage.length === 0) {
      return { message: "Cần bổ sung nguyên liệu cho công thức", data: [] };
    }

    const insufficient = usage
      .filter((u) => u.ingredient.quantity < u.amountToUse)
      .map((u) => u.ingredient.name);
    if (insufficient.length > 0) {
      return {
        message: `Nguyên liệu không đủ: ${insufficient.join(", ")}`,
        data: [],
      };
    }

    // Trừ kho, tạo mẻ, lịch các bước và lượng đã dùng trong một transaction.
    const created = await prisma.$transaction(async (tx) => {
      for (const u of usage) {
        await tx.ingredient.update({
          where: { id: u.ingredientId, isDeleted: false },
          data: { quantity: { decrement: u.amountToUse } },
        });
      }

      const newBatch = await tx.batch.create({
        data: { code: newCode, beerName, volume, notes: notes || null, recipeId, createdById },
      });

      const recipeSteps = await tx.recipeStep.findMany({
        where: { recipeId },
        orderBy: { stepOrder: "asc" },
      });
      await tx.batchStep.createMany({ data: planBatchSteps(newBatch.id, recipeSteps) });

      for (const u of usage) {
        await tx.batchIngredient.create({
          data: { batchId: newBatch.id, ingredientId: u.ingredientId, amountUsed: u.amountToUse },
        });
      }
      return newBatch;
    });

    const fullBatch = await prisma.batch.findUnique({
      where: { id: created.id },
      include: {
        batchIngredients: { include: { ingredient: true } },
        recipe: true,
        createdBy: true,
        batchSteps: true,
      },
    });
    if (!fullBatch) {
      return { message: "Thêm mẻ thất bại", data: null };
    }

    // Kèm giá nhập gần nhất và tình trạng tồn kho của từng nguyên liệu (dùng cho email thông báo).
    const batchIngredients = await Promise.all(
      fullBatch.batchIngredients.map(async (bi) => {
        const latestCost = await prisma.ingredientCostHistory.findFirst({
          where: { ingredientId: bi.ingredientId },
          orderBy: { createdAt: "desc" },
          select: { cost: true },
        });
        return {
          ...bi,
          ingredient: {
            ...bi.ingredient,
            cost: latestCost?.cost ?? 0,
            status: await getIngredientStatus(
              bi.ingredient.quantity,
              bi.ingredient.lowStockThreshold
            ),
          },
        };
      })
    );

    return {
      message: "Thêm mẻ thành công",
      data: {
        ...fullBatch,
        batchIngredients,
        status: getBatchStatus(fullBatch.batchSteps, fullBatch.isCancelled ?? false),
      },
    };
  } catch (e) {
    console.error("Lỗi khi tạo mẻ mới:", e);
    throw new Error("Không thể thêm mẻ mới");
  }
};
