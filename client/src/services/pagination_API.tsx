import { api } from "@/lib/api";

export const paginationIngredientAPI = async (page = 1, limit = 10) => {
  const res = await api.get(
    `/api/pagination-ingredient?page=${page}&limit=${limit}`
  );
  return res.data;
};

export const paginationBatchAPI = async (page = 1, limit = 10) => {
  const res = await api.get(
    `/api/pagination-batch?page=${page}&limit=${limit}`
  );
  return res.data;
};

export const paginationRecipeAPI = async (page = 1, limit = 10) => {
  const res = await api.get(
    `/api/pagination-recipe?page=${page}&limit=${limit}`
  );
  return res.data;
};

export const paginationActivityLogAPI = async (page = 1, limit = 10) => {
  const res = await api.get(
    `/api/pagination-activity-log?page=${page}&limit=${limit}`
  );
  return res.data;
};
