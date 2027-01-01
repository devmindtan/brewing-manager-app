// Ngày giờ theo giờ Việt Nam dùng trong nhật ký hoạt động, ví dụ "01/01/2027, 14:05".
export const formatVNDateTime = (date: Date | string | number = new Date()) =>
  new Date(date).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
