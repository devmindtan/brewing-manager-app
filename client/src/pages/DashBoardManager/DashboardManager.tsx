import { useQuery } from "@tanstack/react-query";
import { TotalBatches } from "./BatchInfo/TotalBatches";
import { TotalIngredients } from "./IngredientInfo/TotalIngredients";
import { TotalRecipes } from "./RecipeInfo/TotalRecipes";
import { getTotalBatchesAPI } from "@/services/statistic_report/statistic_batch_API";
import { getTotalIngredientsAPI } from "@/services/statistic_report/statistic_ingredient_API";
import { getTotalRecipesAPI } from "@/services/statistic_report/statistic_recipe_API";
import { type TotalBatchesInfo } from "@/services/statistic_report/statistic_batch_API";
import { Separator } from "@/components/ui/separator";

export default function DashBoardManager() {
  // API trả { data }; select lấy phần data.
  const { data: totalBatches = null } = useQuery<TotalBatchesInfo>({
    queryKey: ["stats", "total-batches"],
    queryFn: getTotalBatchesAPI,
    select: (r: unknown) => (r as { data: TotalBatchesInfo }).data,
  });
  const { data: totalIngredients = 0 } = useQuery<number>({
    queryKey: ["stats", "total-ingredients"],
    queryFn: getTotalIngredientsAPI,
    select: (r: unknown) => (r as { data: number }).data,
  });
  const { data: totalRecipes = 0 } = useQuery<number>({
    queryKey: ["stats", "total-recipes"],
    queryFn: getTotalRecipesAPI,
    select: (r: unknown) => (r as { data: number }).data,
  });

  return (
    <>
      <div className="flex justify-between items-center flex-wrap gap-2 mt-2">
        <p className="text-3xl font-bold">Tổng quan kho:</p>
      </div>
      <Separator className="my-3" />
      <div className="grid grid-cols-1 py-2 gap-3">
        <div>
          <TotalBatches totalBatches={totalBatches} />
        </div>
        <div>
          <TotalIngredients totalIngredients={totalIngredients} />
        </div>
        <div>
          <TotalRecipes totalRecipes={totalRecipes} />
        </div>
      </div>
    </>
  );
}
