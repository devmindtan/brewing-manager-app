import type { Recipe } from "@/services/CRUD/CRUD_API_Recipe";
import {
  getTotalRecipesMostUsedAPI,
  getTotalRecipesRecentlyUpdatedAPI,
  type RecipeMostUsed,
} from "@/services//statistic_report/statistic_recipe_API";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";

export function TotalRecipes() {
  const { data: recipeMostUsed = [] } = useQuery<RecipeMostUsed[]>({
    queryKey: ["stats", "recipes-most-used"],
    queryFn: getTotalRecipesMostUsedAPI,
    select: (r: unknown) => (r as { data: RecipeMostUsed[] }).data,
  });
  const { data: recipeRecentlyUpdated = [] } = useQuery<Recipe[]>({
    queryKey: ["stats", "recipes-recently-updated"],
    queryFn: getTotalRecipesRecentlyUpdatedAPI,
    select: (r: unknown) => (r as { data: Recipe[] }).data,
  });

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Công thức dùng nhiều nhất</CardTitle>
          <CardDescription>Theo số mẻ đã nấu</CardDescription>
        </CardHeader>
        <CardContent>
          <RankList
            empty="Chưa có mẻ nào dùng công thức"
            rows={recipeMostUsed.map((i) => ({
              key: i.recipe.id,
              name: i.recipe.name,
              value: `${i.usedCount} mẻ`,
            }))}
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Công thức mới cập nhật</CardTitle>
          <CardDescription>5 công thức sửa gần nhất</CardDescription>
        </CardHeader>
        <CardContent>
          <RankList
            empty="Chưa có công thức nào"
            rows={recipeRecentlyUpdated.map((i) => ({
              key: i.id ?? i.name,
              name: i.name,
              value: i.updatedAt ? formatDateTime(i.updatedAt) : "",
            }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function RankList({
  rows,
  empty,
}: {
  rows: { key: string | number; name: string; value: string }[];
  empty: string;
}) {
  if (rows.length === 0) return <p className="text-muted-foreground">{empty}</p>;
  return (
    <ol className="divide-y">
      {rows.map((r) => (
        <li key={r.key} className="flex items-baseline justify-between gap-4 py-2">
          <span className="truncate">{r.name}</span>
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{r.value}</span>
        </li>
      ))}
    </ol>
  );
}
