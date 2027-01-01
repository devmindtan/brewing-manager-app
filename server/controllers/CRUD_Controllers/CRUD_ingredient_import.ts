import { formatVNDateTime } from "../../lib/format";
import { currentUserId } from "../../middlewares/verifyToken";
import { Request, Response } from "express";
import { importIngredient } from "../../services/crud/CRUD_ingredientImport_service";
import { logActivity } from "../../services/logActivity";
import { ingredientImportSchema } from "../../middlewares/schema";

const handleImportIngredientById = async (req: Request, res: Response) => {
  try {
    const parsed = ingredientImportSchema.parse(req.body);

    const handle = await importIngredient({
      ingredientId: Number(parsed.ingredientId),
      amount: Number(parsed.amount),
      totalCost: Number(parsed.totalCost),
      notes: parsed.notes || null,
      createdById: currentUserId(req),
    });

    res.status(200).json(handle);
    const data = handle.data;
    const logLastImportDate = formatVNDateTime(data.updatedAt);

    await logActivity(
      "create",
      "Ingredient Import",
      data.id,
      `${data.createdBy.username} đã nhập kho nguyên liệu "${data.ingredient.name}" với số lượng ${data.amount} ${data.ingredient.unit} vào ${logLastImportDate}`
      // userId // nếu có
    );
  } catch (e) {
    console.error("Lỗi trong controller handleImportIngredientById:", e);
    res.status(500).json({
      message: "Lỗi server khi cập nhập kho nguyên liệu",
    });
  }
};

export { handleImportIngredientById };
