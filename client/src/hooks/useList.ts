import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { invalidateAll } from "@/lib/queryClient";
import { matchesText } from "@/lib/text";

// Danh sách tải một lần (không phân trang), lọc ngay trên trình duyệt.
export function useList<T>(key: string, fetchAll: () => Promise<T[]>) {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const query = useQuery({ queryKey: [key, "all"], queryFn: fetchAll });
  const all = query.data ?? [];
  const searching = searchTerm.trim() !== "";
  return {
    all,
    items: searching ? all.filter((i) => matchesText(i, searchTerm)) : all,
    isLoading: query.isPending,
    isError: query.isError,
    retry: () => query.refetch(),
    searching,
    searchTerm,
    setSearchTerm,
    /** Gọi sau khi thêm / sửa / xoá. */
    refresh: () => invalidateAll(queryClient),
  };
}
