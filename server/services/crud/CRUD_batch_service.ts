import { paginate } from "../pagination";
import { prisma } from "../../lib/prisma";
import { getBatchStatus } from "./batch/status";
import { createBatch } from "./batch/create";
import {
  batchListInclude,
  recipeWithIngredients,
  withRecipeName,
} from "./batch/include";

// Mẻ nấu: đọc, sửa, huỷ, phân trang. Tạo mẻ ở ./batch/create.ts, trạng thái ở ./batch/status.ts.
export { getBatchStatus, type BatchSteps } from "./batch/status";

const getAllBatches = async (): Promise<{
  message: string;
  data: any;
}> => {
  try {
    const data = await prisma.batch.findMany({
      orderBy: { createdAt: "desc" },
      include: batchListInclude,
    });
    const validate = data.map(withRecipeName);
    if (validate.length === 0) {
      return { message: "Chưa có mẻ nào được tạo", data: [] };
    }
    const result = validate.map((batch) => ({
      ...batch,
      status: getBatchStatus(batch.batchSteps, batch.isCancelled ?? false),
    }));
    return {
      message: "Thành công",
      data: result,
    };
  } catch (error) {
    console.error("Lỗi khi lấy danh sách mẻ nấu:", error);
    throw new Error("Lỗi server khi truy xuất mẻ nấu");
  }
};

const getAllCompletedBatches = async (): Promise<{
  message: string;
  data: any;
}> => {
  try {
    const data = await prisma.batch.findMany({
      orderBy: { createdAt: "desc" },
      include: { ...batchListInclude, beerProduct: true },
    });

    const validated = data.map(withRecipeName);

    // Lọc batch hoàn thành & chưa có beerProduct
    const filtered = validated.filter((batch) => {
      const status = getBatchStatus(
        batch.batchSteps,
        batch.isCancelled ?? false
      );
      return status === "Đã hoàn thành" && batch.beerProduct === null;
    });

    if (filtered.length === 0) {
      return {
        message: "Không có mẻ hoàn thành chưa tạo BeerProduct",
        data: [],
      };
    }

    // Thêm status vào kết quả trả về
    const result = filtered.map((batch) => ({
      ...batch,
      status: getBatchStatus(batch.batchSteps, batch.isCancelled ?? false),
    }));

    return {
      message: "Thành công",
      data: result,
    };
  } catch (error) {
    console.error("Lỗi khi lấy danh sách mẻ nấu:", error);
    throw new Error("Lỗi server khi truy xuất mẻ nấu");
  }
};

const getBatchById = async (
  id: number
): Promise<{ message: string; data: any }> => {
  try {
    const data = await prisma.batch.findUnique({
      where: { id },
      include: {
        ...batchListInclude,
        recipe: {
          include: { ...recipeWithIngredients.include, steps: true },
        },
      },
    });

    if (!data) {
      return { message: "Chưa có mẻ nào được tạo", data: [] };
    }

    const batchIngredients = data.batchIngredients.map((bi) => ({
      ...bi,
      ingredient: {
        id: bi.ingredientId,
        name: bi.ingredient
          ? `${bi.ingredient.name}${
              bi.ingredient.isDeleted ? " (đã bị xóa)" : ""
            }`
          : "Nguyên liệu không xác định",
        type: bi.ingredient?.type ?? null,
        unit: bi.ingredient?.unit ?? "Không rõ",
      },
    }));

    const { recipe } = withRecipeName(data);

    const status = getBatchStatus(data.batchSteps, data.isCancelled ?? false);
    return {
      message: "Thành công",
      data: {
        id: data.id,
        code: data.code,
        beerName: data.beerName,
        volume: data.volume,
        recipeId: data.recipeId,
        createdById: data.createdById,
        createdBy: data.createdBy,
        isCancelled: data.isCancelled,
        recipeName: recipe.name,
        createdAt: data.createdAt,
        batchIngredients,
        recipe,
        batchSteps: data.batchSteps,
        status,
      },
    };
  } catch (error) {
    console.error("Lỗi khi lấy danh sách mẻ nấu:", error);
    throw new Error("Lỗi server khi truy xuất mẻ nấu");
  }
};

const getBatchStepById = async (id: number) => {
  try {
    const batchStep = await prisma.batchStep.findUnique({
      where: { id },
    });
    if (!batchStep) {
      return { message: "Chưa có bước nào được tạo", data: [] };
    }
    return {
      message: "Thành công",
      data: batchStep,
    };
  } catch (e) {
    console.error("Lỗi khi lấy danh sách cách bước nấu:", e);
    throw new Error("Lỗi server khi truy xuất các bước nấu");
  }
};

export const updateFeedbackBatchStep = async (
  id: number,
  updateData: {
    feedback: string;
    actualDuration: string;
  }
) => {
  try {
    const existing = await prisma.batch.findUnique({
      where: { id },
    });
    if (!existing) {
      return { message: "Không tim thấy mẻ", data: [] };
    }
    // console.log("Dữ liệu cập nhật batchStep:", updateData);
    const updateBatchStep = await prisma.batchStep.update({
      where: { id },
      data: updateData,
    });

    return {
      message: "Cập nhật feedback thành công",
      data: updateBatchStep,
    };
  } catch (e) {
    console.error("Lỗi khi cập nhật mẻ:", e);
    throw new Error("Không thể cập nhật mẻ");
  }
};

const updateBatchById = async (
  id: number,
  updateData: {
    beerName?: string;
    notes?: string;
  }
): Promise<{ message: string; data: any }> => {
  try {
    const existing = await prisma.batch.findUnique({
      where: { id },
    });
    if (!existing) {
      return { message: "Không tim thấy mẻ", data: [] };
    }
    const updated = await prisma.batch.update({
      where: { id },
      data: updateData,
      include: {
        batchIngredients: batchListInclude.batchIngredients,
        recipe: recipeWithIngredients,
        batchSteps: true,
      },
    });

    return {
      message: "Cập nhật nguyên liệu thành công",
      data: updated,
    };
  } catch (e) {
    console.error("Lỗi khi cập nhật mẻ:", e);
    throw new Error("Không thể cập nhật mẻ");
  }
};

const deleteBacthById = async (
  id: number
): Promise<{ message: string; data: any }> => {
  try {
    const existing = await prisma.batch.findUnique({
      where: { id },
    });
    if (!existing) {
      return { message: "Không tim thấy mẻ", data: [] };
    }
    const deleted = await prisma.batch.delete({
      where: { id },
    });
    return {
      message: "Xóa mẻ thành công",
      data: deleted,
    };
  } catch (e) {
    console.error("Lỗi khi xóa mẻ:", e);
    throw new Error("Không thể xóa mẻ");
  }
};

const cancelBatchById = async (
  id: number
): Promise<{ message: string; data: any }> => {
  try {
    const existing = await prisma.batch.findUnique({
      where: { id },
    });

    if (!existing) {
      return { message: "Không tìm thấy mẻ", data: null };
    }

    if (existing.isCancelled) {
      return { message: "Mẻ đã bị hủy trước đó", data: existing };
    }

    const canceled = await prisma.batch.update({
      where: { id },
      data: {
        isCancelled: true,
      },
    });

    return {
      message: "Hủy mẻ thành công",
      data: canceled,
    };
  } catch (e) {
    console.error("Lỗi khi hủy mẻ:", e);
    return {
      message: "Đã xảy ra lỗi khi hủy mẻ",
      data: null,
    };
  }
};

const getBatchPage = async (page: number, limit: number) => {
  return paginate({
    page,
    limit,
    model: "batch",
    include: {
      ...batchListInclude,
      createdBy: { select: { username: true, phone: true, branch: true } },
    },
    orderBy: { id: "desc" },
    enhanceItem: async (batch) => ({
      ...withRecipeName(batch),
      status: getBatchStatus(batch.batchSteps, batch.isCancelled),
    }),
  });
};

export {
  getAllBatches,
  getBatchById,
  createBatch,
  deleteBacthById,
  updateBatchById,
  getBatchPage,
  getBatchStepById,
  cancelBatchById,
  getAllCompletedBatches,
};
