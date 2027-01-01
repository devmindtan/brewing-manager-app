import { api } from "@/lib/api";

export const getAllTypesAPI = async () => {
  const res = await api.get(`/api/types`);
  return res.data.data;
};

export const createTypeAPI = async (typeName: string) => {
  const res = await api.post(`/api/type`, { typeName });
  return res.data;
};

export const deleteTypeAPI = async (id: number) => {
  const res = await api.delete(`/api/type/${id}`);
  return res.data;
};
