import type { Prisma } from "@prisma/client";

// Các phần include dùng chung cho truy vấn mẻ.
export const createdByPublic = {
  select: {
    username: true,
    phone: true,
    email: true,
    fullname: true,
    birthday: true,
    branch: true,
  },
} satisfies Prisma.UserDefaultArgs;

export const recipeWithIngredients = {
  include: { recipeIngredients: { include: { ingredient: true } } },
} satisfies Prisma.RecipeDefaultArgs;

export const batchListInclude = {
  batchIngredients: { include: { ingredient: true } },
  recipe: recipeWithIngredients,
  createdBy: createdByPublic,
  batchSteps: true,
} satisfies Prisma.BatchInclude;

// Công thức đã xoá mềm vẫn hiện tên, kèm chú thích.
export const deletedRecipeName = (
  recipe: { name: string; isDeleted: boolean } | null | undefined
) => (recipe?.isDeleted ? `${recipe.name} (đã bị xóa)` : recipe?.name);

export const withRecipeName = <T extends { recipe: { name: string; isDeleted: boolean } | null }>(
  batch: T
) => ({
  ...batch,
  recipe: { ...batch.recipe, name: deletedRecipeName(batch.recipe) },
});
