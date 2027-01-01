import { api } from "@/lib/api";

export interface StockStatus {
  outOfStock: number;
  lowStock: number;
}

export const getTotalIngredientsAPI = async () => {
  const res = await api.get(`/api/total-ingredients`);
  return res.data;
};

export const getIngredientStockStatusAPI = async () => {
  const res = await api.get(`/api/total-ingredients-stock-status`);
  return res.data;
};
