import { api } from "@/lib/api";
import { type Ingredient } from "./CRUD_API_Ingredient";
import type { UserInfo } from "./CRUD_API_Batch";

export interface RecipeIngredient {
  id: number;
  ingredientId: number | string;
  amountNeeded: number | string;
  ingredient: Ingredient;
}

export interface RecipeIngredientInput {
  ingredientId: string;
  amountNeeded: string;
}

export interface RecipeIngredientUpdate {
  ingredientId: string | number;
  amountNeeded: string | number;
  ingredient: {
    id: number;
    name: string;
    unit: string;
  };
}

export interface RecipeStep {
  id?: number;
  recipeId?: number;
  stepOrder: number;
  name: string;
  durationMinutes: number;
}

export interface Recipe {
  id: number;
  name: string;
  recipeIngredients: RecipeIngredientInput[];
  description?: string;
  notes?: string;
  instructions?: string;
  createdAt: string;
  updatedAt?: string;
  createdById?: number;
  createdBy?: UserInfo;
  steps: RecipeStep[];
}

export interface RecipeUpate {
  id: number;
  name: string;
  recipeIngredients: RecipeIngredientUpdate[];
  description?: string;
  notes?: string;
  instructions?: string;
  createdAt: string;
  steps: RecipeStep[];
}

type RecipeInput = Omit<Recipe, "id" | "createdAt">;

export const getAllRecipesAPI = async () => {
  const res = await api.get(`/api/recipes`);
  // console.log(res.data.data);
  return res.data.data;
};

export const getRecipeByIdAPI = async (id: number) => {
  const res = await api.get(`/api/recipe/${id}`);
  return res.data.data;
};

export const createRecipeAPI = async (data: RecipeInput) => {
  const res = await api.post(`/api/recipe`, data);
  return res.data;
};

export const updateRecipeByIdAPI = async (
  id: number,
  updatedData: Partial<RecipeUpate>
) => {
  const res = await api.put(`/api/recipe/${id}`, updatedData);
  console.log(res.data);
  return res.data;
};

export const deleteRecipeByIdAPI = async (id: number) => {
  const res = await api.delete(`/api/recipe/${id}`);
  return res.data;
};
