import { api } from "@/lib/api";

export interface TemperatureLog {
  id: number;
  batchId: number | null;
  temperature: number;
  timestamp: string;
}

export interface LatestTemperature {
  temperature: string;
  timestamp: string;
  batchId: number | null;
}

// Số đo mới nhất (của một mẻ, hoặc của cảm biến nói chung). null khi chưa có.
export const getLatestTempAPI = async (
  batchId?: number
): Promise<LatestTemperature | null> => {
  try {
    const res = await api.get(`/api/latest-temp`, {
      params: batchId ? { batchId } : undefined,
    });
    return res.data;
  } catch (e) {
    if ((e as { response?: { status?: number } }).response?.status === 404) return null;
    throw e;
  }
};

export const getAllTempsAPI = async (batchId: number): Promise<TemperatureLog[]> => {
  const res = await api.get(`/api/temps`, { params: { batchId } });
  return res.data.data.data;
};
