import { api } from "@/lib/api";

export interface TotalBatchesInfo {
  total: number;
  totalInProgress: number;
  totalDone: number;
  totalCancel: number;
  byTime: {
    weeklyTotal: number;
    monthlyTotal: number;
    yearlyTotal: number;
  };
}

export const getTotalBatchesAPI = async () => {
  const res = await api.get(`/api/total-batches`);
  return res.data;
};

export const getTotalBatchesByTimeAPI = async () => {
  const res = await api.get(`/api/total-batches-by-time`);
  return res.data;
};

export const getBatchSummaryByDateRangeAPI = async () => {
  const res = await api.get(`/api/batch-summary-by-date-range`);
  return res.data;
};
