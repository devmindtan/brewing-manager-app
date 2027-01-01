import { api } from "@/lib/api";

export interface Supplier {
  id?: number;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
}

export const getAllSuppliersAPI = async () => {
  const res = await api.get(`/api/suppliers`);
  return res.data;
};
export const getSupplierByIdAPI = async (id: number) => {
  const res = await api.get(`/api/supplier/${id}`);
  return res.data;
};

export const createNewSupplierAPI = async (data: Supplier) => {
  const res = await api.post(`/api/supplier`, data);
  return res.data;
};
export const updateSupplierByIdAPI = async (
  id: number,
  data: Partial<Supplier>
) => {
  const res = await api.put(`/api/supplier/${id}`, data);
  return res.data;
};
export const deleteSupplierByIdAPI = async (id: number) => {
  const res = await api.delete(`/api/supplier/${id}`);
  return res.data;
};
