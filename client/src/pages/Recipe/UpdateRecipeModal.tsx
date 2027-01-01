import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import {
  updateRecipeByIdAPI,
  type RecipeIngredient,
  type RecipeIngredientUpdate,
  type RecipeUpate,
} from "@/services/CRUD/CRUD_API_Recipe";
import type { Ingredient } from "@/services/CRUD/CRUD_API_Ingredient";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RecipeFormBody, type RecipeDraft } from "./RecipeFormBody";
import { isRecipeUnchanged, recipeFormError } from "./recipeForm";

interface Props {
  showUpdateModal: boolean;
  handleClose: () => void;
  selectedRecipe: RecipeUpate | null;
  handlePaginationAPI: () => void;
  setSelectedRecipe: React.Dispatch<React.SetStateAction<RecipeUpate | null>>;
  selectedRecipeIngredient: RecipeIngredient[] | null;
  setSelectedRecipeIngredient: React.Dispatch<
    React.SetStateAction<RecipeIngredient[] | null>
  >;
  ingredients: Ingredient[];
}

type Draft = RecipeDraft<RecipeIngredientUpdate>;

const newRow = (): RecipeIngredientUpdate => ({
  ingredientId: "",
  amountNeeded: "",
  ingredient: { id: 0, name: "", unit: "" },
});

export default function UpdateRecipeModal({
  showUpdateModal,
  handleClose,
  selectedRecipe,
  setSelectedRecipe,
  handlePaginationAPI,
  selectedRecipeIngredient,
  setSelectedRecipeIngredient,
  ingredients,
}: Props) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  // Mỗi lần mở modal, nạp lại từ công thức đang xem.
  useEffect(() => {
    if (!showUpdateModal || !selectedRecipe) return;
    setDraft({
      name: selectedRecipe.name ?? "",
      description: selectedRecipe.description ?? "",
      note: selectedRecipe.note ?? "",
      recipeIngredients: (selectedRecipeIngredient ?? []).map((ri) => ({
        ingredientId: ri.ingredient.id,
        amountNeeded: ri.amountNeeded,
        ingredient: ri.ingredient,
      })),
      steps: selectedRecipe.steps ?? [],
    });
  }, [showUpdateModal, selectedRecipe, selectedRecipeIngredient]);

  const save = async () => {
    if (!selectedRecipe || !draft) return;
    const error = recipeFormError(draft);
    if (error) return toast.warning(error);
    if (isRecipeUnchanged(selectedRecipe, draft)) {
      return toast.info("Không có thay đổi nào để lưu");
    }
    setSaving(true);
    try {
      const data = await updateRecipeByIdAPI(selectedRecipe.id, {
        ...draft,
        instructions: selectedRecipe.instructions ?? "",
      });
      toast.success(data.message);
      handleClose();
      handlePaginationAPI();
      setSelectedRecipe(data.data);
      setSelectedRecipeIngredient(data.data.recipeIngredients);
    } catch (err) {
      const e = err as AxiosError<{ message?: string }>;
      toast.error(e.response?.data?.message || "Không lưu được công thức");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={showUpdateModal} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[680px]">
        <DialogHeader>
          <DialogTitle>Sửa công thức</DialogTitle>
          <DialogDescription>
            {selectedRecipe?.name} · mã {selectedRecipe?.id}
          </DialogDescription>
        </DialogHeader>
        {draft && (
          <RecipeFormBody
            value={draft}
            onChange={(patch) => setDraft((d) => (d ? { ...d, ...patch } : d))}
            ingredients={ingredients}
            newRow={newRow}
            recipeId={selectedRecipe?.id}
          />
        )}
        <DialogFooter>
          <Button variant="secondary" onClick={handleClose}>
            Đóng
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving ? "Đang lưu…" : "Lưu thay đổi"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
