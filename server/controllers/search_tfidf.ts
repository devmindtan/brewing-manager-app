import { Request, Response } from "express";
import { searchDocuments } from "../services/tfidfService";
import { getAllIngredients } from "../services/crud/CRUD_ingredient_service";
import { getAllBatches } from "../services/crud/CRUD_batch_service";
import { getAllRecipes } from "../services/crud/CRUD_recipe_service";

// Tạo handler tìm kiếm: lấy toàn bộ bản ghi, lọc bản ghi khớp, xếp theo TF-IDF.
const makeSearchHandler =
  (load: () => Promise<{ data: any }>, label: string) =>
  async (req: Request, res: Response) => {
    const query = req.body?.query;
    if (typeof query !== "string" || !query.trim()) {
      return res.status(400).json({ error: "Missing query" });
    }
    try {
      const all = await load();
      res.json(await searchDocuments(query, all.data));
    } catch (err) {
      console.error(`Lỗi khi tìm ${label}:`, err);
      res.status(500).json({ error: `Không thể tìm ${label}` });
    }
  };

export const searchIngredient = makeSearchHandler(getAllIngredients, "nguyên liệu");
export const searchBatch = makeSearchHandler(getAllBatches, "mẻ");
export const searchRecipe = makeSearchHandler(getAllRecipes, "công thức");
