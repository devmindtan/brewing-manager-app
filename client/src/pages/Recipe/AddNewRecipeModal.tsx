import { useState } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import {
  createRecipeAPI,
  type RecipeIngredientInput,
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
import { checkUser } from "@/components/Auth/Check";
import { RecipeFormBody, type RecipeDraft } from "./RecipeFormBody";
import { recipeFormError } from "./recipeForm";

interface Props {
  showAddModal: boolean;
  handleClose: () => void;
  ingredients: Ingredient[];
  handlePaginationAPI: () => void;
}

type Draft = RecipeDraft<RecipeIngredientInput>;

const empty = (): Draft => ({
  name: "",
  description: "",
  note: "",
  recipeIngredients: [],
  steps: [],
});

export default function AddNewRecipeModal({
  showAddModal,
  handleClose,
  handlePaginationAPI,
  ingredients,
}: Props) {
  const [draft, setDraft] = useState<Draft>(empty);
  const [saving, setSaving] = useState(false);

  const create = async () => {
    const error = recipeFormError(draft);
    if (error) return toast.warning(error);
    setSaving(true);
    try {
      // Người tạo do server lấy từ token; gửi kèm để giữ tương thích kiểu dữ liệu.
      const data = await createRecipeAPI({
        ...draft,
        instructions: "",
        createdById: checkUser()?.id ?? 0,
      });
      if (data.data == null) {
        toast.error(data.message);
        return;
      }
      toast.success(data.message);
      setDraft(empty());
      handlePaginationAPI();
      handleClose();
    } catch (err) {
      const e = err as AxiosError<{ message?: string }>;
      toast.error(e.response?.data?.message || "Không thêm được công thức");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={showAddModal} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[680px]">
        <DialogHeader>
          <DialogTitle>Thêm công thức</DialogTitle>
          <DialogDescription>
            Nguyên liệu tính cho 60 lít; khi tạo mẻ sẽ nhân theo thể tích mẻ.
          </DialogDescription>
        </DialogHeader>
        <RecipeFormBody
          value={draft}
          onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
          ingredients={ingredients}
          newRow={() => ({ ingredientId: "", amountNeeded: "" })}
        />
        <DialogFooter>
          <Button variant="secondary" onClick={handleClose}>
            Đóng
          </Button>
          <Button onClick={create} disabled={saving}>
            {saving ? "Đang lưu…" : "Thêm công thức"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
