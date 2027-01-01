import { api } from "@/lib/api";

export interface ActivityLog {
  id: number;
  action: string;
  entity: string;
  entityId: number;
  description: string;
  timestamp: string;
  userId?: string;
}

export const getAllActivityLogsAPI = async () => {
  const res = await api.get(`/api/activity-logs`);
  return res.data.data;
};

export const getActivityLogByIdAPI = async (id: number) => {
  const res = await api.get(`/api/activity-log/${id}`);
  return res.data.data;
};
