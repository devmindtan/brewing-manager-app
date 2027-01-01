// Ngày giờ theo giờ Việt Nam, dạng 13:05 01/01/2027 (giống server/lib/format.ts).
export const formatDateTime = (value: string | number | Date) =>
  new Date(value).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export const formatTime = (value: string | number | Date, withSeconds = false) =>
  new Date(value).toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    ...(withSeconds ? { second: "2-digit" } : {}),
  });

// Số theo kiểu Việt Nam: 1.234,5 (tối đa 2 chữ số lẻ).
export const formatNumber = (value: number | string | null | undefined, maxDecimals = 2) =>
  value == null || value === "" || Number.isNaN(Number(value))
    ? "—"
    : Number(value).toLocaleString("vi-VN", { maximumFractionDigits: maxDecimals });

// Tiền VNĐ, không có phần lẻ.
export const formatMoney = (value: number | string | null | undefined) =>
  formatNumber(value, 0);
