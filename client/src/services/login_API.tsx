import { api } from "@/lib/api";

export interface LoginInput {
  username: string;
  password: string;
}

export const loginAPI = async (data: LoginInput) => {
  const res = await api.post(`/api/user-login`, data);
  //   console.log(res.data);
  return res.data;
};
