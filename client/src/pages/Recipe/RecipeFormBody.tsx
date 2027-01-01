import type { Ingredient } from "@/services/CRUD/CRUD_API_Ingredient";
import type { RecipeStep } from "@/services/CRUD/CRUD_API_Recipe";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RecipeIngredientsEditor, type IngredientRow } from "./RecipeIngredientsEditor";
import { RecipeStepsEditor } from "./RecipeStepsEditor";

export interface RecipeDraft<T extends IngredientRow> {
  name: string;
  description: string;
  note: string;
  recipeIngredients: T[];
  steps: RecipeStep[];
}

interface Props<T extends IngredientRow> {
  value: RecipeDraft<T>;
  onChange: (patch: Partial<RecipeDraft<T>>) => void;
  ingredients: Ingredient[];
  newRow: () => T;
  recipeId?: number | undefined;
}

// Phần thân form công thức, dùng chung cho modal thêm và sửa.
export function RecipeFormBody<T extends IngredientRow>({
  value,
  onChange,
  ingredients,
  newRow,
  recipeId,
}: Props<T>) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="recipe-name">Tên công thức</Label>
          <Input
            id="recipe-name"
            placeholder="Ví dụ: Pilsner 12°"
            value={value.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="recipe-description">Mô tả</Label>
          <Input
            id="recipe-description"
            placeholder="Kiểu bia, hương vị chính"
            value={value.description}
            onChange={(e) => onChange({ description: e.target.value })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="recipe-note">Ghi chú</Label>
          <Textarea
            id="recipe-note"
            rows={2}
            placeholder="Ví dụ: dry hopping sau 5 ngày"
            value={value.note}
            onChange={(e) => onChange({ note: e.target.value })}
          />
        </div>
      </div>

      <RecipeIngredientsEditor
        rows={value.recipeIngredients}
        ingredients={ingredients}
        newRow={newRow}
        onChange={(recipeIngredients) => onChange({ recipeIngredients })}
      />

      <RecipeStepsEditor
        steps={value.steps}
        recipeId={recipeId}
        onChange={(steps) => onChange({ steps })}
      />
    </div>
  );
}
