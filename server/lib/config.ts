// Cấu hình server, đọc từ biến môi trường ở MỘT chỗ. index.ts gọi dotenv.config()
// trước khi import app, nên các giá trị dưới đây đã có khi module này được nạp.

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Thiếu biến môi trường ${name}. Xem server/.env.example để biết cách đặt.`
    );
  }
  return value;
};

// Khoá ký JWT. Bắt buộc: không còn giá trị mặc định viết cứng trong code.
export const JWT_SECRET = required("JWT_SECRET");

// Danh sách origin được gọi API, cách nhau bằng dấu phẩy.
// Để trống = cho phép mọi origin (hành vi cũ), server sẽ in cảnh báo.
export const CORS_ORIGINS = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

// Khoá của thiết bị ESP32, gửi qua header `x-device-key`.
// Để trống = endpoint ghi nhiệt độ từ thiết bị bị khoá (trả 503).
export const DEVICE_API_KEY = process.env.DEVICE_API_KEY || "";
