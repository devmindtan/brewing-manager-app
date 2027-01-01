import { api } from "@/lib/api";

export const searchIngredientAPI = async (query: string) => {
  const res = await api.post(`/api/search-ingredient`, {
    query: query,
  });
  return res.data;
};

export const searchBatchAPI = async (query: string) => {
  const res = await api.post(`/api/search-batch`, {
    query: query,
  });
  return res.data;
};

export const searchRecipeAPI = async (query: string) => {
  const res = await api.post(`/api/search-recipe`, {
    query: query,
  });
  return res.data;
};
