import { api } from "@/lib/api";
import type { Supplier } from "./CRUD_API_Supplier";

export interface Ingredient {
  id: number;
  name: string;
  type: string;
  unit: string;
  quantity: number;
  cost?: number;
  allCost?: IngredientCostHistory[];
  supplierId?: number;
  supplier?: Supplier | null;
  lowStockThreshold: number | string;
  lastImportDate: string | null;
  notes?: string;
  status: string;
}

export interface IngredientCostHistory {
  id: number;
  ingredientId: number;
  cost: number;
  createdAt: string;
  note: string;
}

type IngredientInput = Omit<Ingredient, "id" | "status">;

export const getAllIngredientsAPI = async () => {
  const res = await api.get(`/api/ingredients`);
  return res.data.data;
};

export const getIngredientByIdAPI = async (id: number) => {
  const res = await api.get(`/api/ingredient/${id}`);
  return res.data.data;
};

export const createIngredientAPI = async (data: IngredientInput) => {
  const res = await api.post(`/api/ingredient/`, data);
  return res.data;
};

export const createIngredientCostAPI = async (data: {
  ingredientId: number;
  cost: string;
  note: string;
}) => {
  const res = await api.post(`/api/ingredient-cost/`, data);
  return res.data;
};

export const updateIngredientByIdAPI = async (
  id: number,
  updatedData: Partial<IngredientInput>
) => {
  const res = await api.put(`/api/ingredient/${id}`, updatedData);
  return res.data; // thường là nguyên liệu đã được cập nhật
};

export const deleteIngredientByIdAPI = async (id: number) => {
  const res = await api.delete(`/api/ingredient/${id}`);
  return res.data; // thường là thông báo thành công
};
