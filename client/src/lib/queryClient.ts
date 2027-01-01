import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Dữ liệu dùng lại trong 30 giây khi quay lại trang, rồi tải lại nền.
      staleTime: 30_000,
      // 401 đã được lib/api.ts xử lý (đăng xuất); lỗi khác thử lại 1 lần.
      retry: (count, error: unknown) =>
        count < 1 &&
        (error as { response?: { status?: number } })?.response?.status !== 401,
      refetchOnWindowFocus: false,
    },
  },
});

// Sau khi thêm / sửa / xoá bất cứ thứ gì: đánh dấu mọi dữ liệu là cũ. Danh sách
// đang hiển thị tải lại ngay, trang khác tải lại khi mở. Các trang liên quan đến
// nhau (tạo mẻ trừ tồn kho, nhập kho đổi số liệu tổng quan) nên không làm mới lẻ.
export const invalidateAll = (client: QueryClient = queryClient) =>
  client.invalidateQueries();
