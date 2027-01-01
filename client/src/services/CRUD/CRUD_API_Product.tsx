import { api } from "@/lib/api";

export interface Product {
  id?: number;
  code: string;
  name: string;
  volume: string; // Dung tích sản phẩm, có thể là số lượng hoặc thể tích tùy theo loại sản phẩm
  description?: string;
  unitType: string; // Loại đơn vị của sản phẩm (ví dụ: chai, thùng, v.v.)
  createdAt?: string; // Ngày tạo sản phẩm
  updatedAt?: string; // Ngày cập nhật sản phẩm
  beerProducts?: {
    id: number;
    batchId: number;
    quantity: number;
    productionDate: string;
    expiryDate: string;
    status: string;
    notes?: string;
  }[];
}

export const getAllProductsAPI = async () => {
  const res = await api.get(`/api/products`);
  return res.data;
};
export const getProductByIdAPI = async (id: number) => {
  const res = await api.get(`/api/product/${id}`);
  return res.data;
};

export const createNewProductAPI = async (data: Product) => {
  const res = await api.post(`/api/product`, data);
  return res.data;
};

export const updateProductByIdAPI = async (
  id: number,
  updatedData: Partial<Product>
) => {
  const res = await api.put(`/api/product/${id}`, updatedData);
  return res.data;
};

export const deleteProductByIdAPI = async (id: number) => {
  const res = await api.delete(`/api/product/${id}`);
  return res.data;
};
