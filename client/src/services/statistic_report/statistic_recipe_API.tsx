import { api } from "@/lib/api";
import { type Recipe } from "../CRUD/CRUD_API_Recipe";

export interface RecipeMostUsed {
  recipe: Recipe;
  usedCount: number;
}

export const getTotalRecipesAPI = async () => {
  const res = await api.get(`/api/total-recipes`);
  return res.data;
};

export const getTotalRecipesMostUsedAPI = async () => {
  const res = await api.get(`/api/top-5-recipes-most-used`);
  return res.data;
};
export const getTotalRecipesRecentlyUpdatedAPI = async () => {
  const res = await api.get(`/api/top-5-recipes-recently-updated`);
  return res.data;
};
