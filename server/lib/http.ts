import { Response } from "express";
import { ZodError } from "zod";

// Trả lỗi cho client. Lỗi dữ liệu đầu vào (zod) -> 400 kèm thông điệp; mọi lỗi
// khác -> 500, để request không bao giờ bị treo mà không có phản hồi.
export const sendError = (res: Response, e: unknown, context: string) => {
  if (e instanceof ZodError) {
    const message = e.issues.map((issue) => issue.message).toString();
    console.error(`Lỗi dữ liệu trong ${context}:`, message);
    return res.status(400).json({ message });
  }
  console.error(`Lỗi trong ${context}:`, e);
  return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
};
