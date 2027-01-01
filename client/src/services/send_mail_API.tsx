import { api } from "@/lib/api";

export const sendAlertEmailAPI = async (
  subject: string,
  text: string,
  html: string
) => {
  const res = await api.post(`/api/send-email`, {
    subject,
    text,
    html,
  });
  return res.data;
};
