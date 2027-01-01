import { useQuery } from "@tanstack/react-query";
import { TotalBatches } from "./BatchInfo/TotalBatches";
import { TotalRecipes } from "./RecipeInfo/TotalRecipes";
import { KeyFigures } from "./KeyFigures";
import {
  getTotalBatchesAPI,
  type TotalBatchesInfo,
} from "@/services/statistic_report/statistic_batch_API";
import {
  getIngredientStockStatusAPI,
  getTotalIngredientsAPI,
  type StockStatus,
} from "@/services/statistic_report/statistic_ingredient_API";
import { getTotalRecipesAPI } from "@/services/statistic_report/statistic_recipe_API";

// API thống kê trả { data }.
const pick = <T,>(r: unknown) => (r as { data: T }).data;

export default function DashBoardManager() {
  const batches = useQuery<TotalBatchesInfo>({
    queryKey: ["stats", "total-batches"],
    queryFn: getTotalBatchesAPI,
    select: pick<TotalBatchesInfo>,
  });
  const ingredients = useQuery<number>({
    queryKey: ["stats", "total-ingredients"],
    queryFn: getTotalIngredientsAPI,
    select: pick<number>,
  });
  const stock = useQuery<StockStatus>({
    queryKey: ["stats", "ingredient-stock"],
    queryFn: getIngredientStockStatusAPI,
    select: pick<StockStatus>,
  });
  const recipes = useQuery<number>({
    queryKey: ["stats", "total-recipes"],
    queryFn: getTotalRecipesAPI,
    select: pick<number>,
  });

  const loading = [batches, ingredients, stock, recipes].some((q) => q.isPending);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Tổng quan</h1>
        <p className="text-muted-foreground">Sản xuất và tồn kho hiện tại</p>
      </div>
      <KeyFigures
        loading={loading}
        figures={[
          { label: "Mẻ đang nấu", value: batches.data?.totalInProgress },
          { label: "Mẻ hoàn thành", value: batches.data?.totalDone },
          { label: "Mẻ đã hủy", value: batches.data?.totalCancel },
          { label: "Tổng số mẻ", value: batches.data?.total },
          { label: "Nguyên liệu", value: ingredients.data },
          { label: "Sắp hết hàng", value: stock.data?.lowStock, alert: "warning" },
          { label: "Hết hàng", value: stock.data?.outOfStock, alert: "danger" },
          { label: "Công thức", value: recipes.data },
        ]}
      />
      <TotalBatches />
      <TotalRecipes />
    </div>
  );
}
