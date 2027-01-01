import { api } from "@/lib/api";

export interface TemperatureLog {
  id: number;
  batchId: number;
  temperature: number;
  timestamp: string;
}

export const getLatestTempAPI = async () => {
  const res = await api.get(`/api/latest-temp`);
  return res.data;
};

export const getAllTempsAPI = async (batchId: number) => {
  const res = await api.get(`/api/temps?batchId=${batchId}`);
  return res.data;
};
