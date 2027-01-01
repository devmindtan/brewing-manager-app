import type { RecipeStep } from "@/services/CRUD/CRUD_API_Recipe";
import type { IngredientRow } from "./RecipeIngredientsEditor";

interface RecipeFields {
  name?: string;
  description?: string;
  notes?: string;
  instructions?: string;
  recipeIngredients?: IngredientRow[];
  steps?: RecipeStep[];
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const text = (v?: string) => v ?? "";

// So bản đang sửa với bản gốc: true nếu không có gì thay đổi.
export function isRecipeUnchanged(original: RecipeFields, edited: RecipeFields) {
  const ingredients = (r: RecipeFields) =>
    (r.recipeIngredients ?? []).map((i) => [Number(i.ingredientId), Number(i.amountNeeded)]);
  const steps = (r: RecipeFields) =>
    (r.steps ?? []).map((s) => [s.stepOrder, s.name, s.durationMinutes]);
  return (
    text(original.name) === text(edited.name) &&
    text(original.description) === text(edited.description) &&
    text(original.notes) === text(edited.notes) &&
    text(original.instructions) === text(edited.instructions) &&
    same(ingredients(original), ingredients(edited)) &&
    same(steps(original), steps(edited))
  );
}

// Thiếu gì thì trả câu báo, đủ thì trả null.
export function recipeFormError(form: RecipeFields): string | null {
  if (!form.name?.trim()) return "Nhập tên công thức";
  const rows = form.recipeIngredients ?? [];
  if (rows.length === 0) return "Thêm ít nhất một nguyên liệu";
  if (rows.some((r) => !r.ingredientId || !(Number(r.amountNeeded) > 0)))
    return "Mỗi dòng nguyên liệu cần chọn nguyên liệu và lượng lớn hơn 0";
  if ((form.steps ?? []).length === 0) return "Thêm ít nhất một bước";
  return null;
}
