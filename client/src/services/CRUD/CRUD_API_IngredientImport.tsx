import { api } from "@/lib/api";

export interface ImportIngredient {
  ingredientId: string;
  amount: string;
  totalCost: string;
  notes?: string;
  createdById: number;
}

export const importIngredientAPI = async (data: ImportIngredient) => {
  const res = await api.post(`/api/ingredient-imports`, data);
  return res.data;
};
