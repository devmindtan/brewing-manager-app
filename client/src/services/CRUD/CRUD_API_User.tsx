import { api } from "@/lib/api";

export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
}

export interface User {
  id?: number;
  username: string;
  role: Role;
  phone: string;
  email: string;
  fullname: string;
  birthday: string;
  branch?: string | null;
  createdAt?: string;
  updatedAt?: string;
  totalBatch?: number;
}

export const getAllUsersAPI = async () => {
  const res = await api.get(`/api/users`);
  return res.data;
};

export const getUserByIdAPI = async (id: number) => {
  const res = await api.get(`/api/user/${id}`);
  return res.data;
};

export const createNewUserAPI = async (data: User) => {
  const res = await api.post(`/api/create-user`, data);
  return res.data;
};

export const updateUserByIdAPI = async (id: number, data: Partial<User>) => {
  const res = await api.put(`/api/update-user/${id}`, data);
  return res.data;
};

export const deleteUserByIdAPI = async (id: number, currentUserId: number) => {
  const res = await api.delete(`/api/delete-user/${id}`, {
    data: {
      currentUserId, // truyền vào body của request
    },
  });
  return res.data;
};
