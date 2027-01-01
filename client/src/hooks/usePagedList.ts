import { useEffect, useState } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useDebounced } from "./useDebounced";
import { invalidateAll } from "@/lib/queryClient";

interface Page<T> {
  data: T[];
  currentPage: number;
  totalPages: number;
}

interface Options<T> {
  /** Khoá cache, ví dụ "batches". Mọi query của danh sách bắt đầu bằng khoá này. */
  key: string;
  fetchPage: (page: number, limit: number) => Promise<Page<T>>;
  search?: (query: string) => Promise<T[]>;
  limit: number;
  /** Lưu trang đang xem vào localStorage dưới tên này. */
  storageKey?: string;
  /** Tự tải lại sau mỗi n mili giây (chỉ khi không tìm kiếm). */
  refetchInterval?: number;
}

const readNumber = (key: string | undefined, fallback: number) => {
  if (!key) return fallback;
  const n = Number(localStorage.getItem(key));
  return Number.isInteger(n) && n > 0 ? n : fallback;
};

// Danh sách có phân trang + ô tìm kiếm, dùng TanStack Query (cache, tải lại).
export function usePagedList<T>({
  key,
  fetchPage,
  search,
  limit,
  storageKey,
  refetchInterval,
}: Options<T>) {
  const queryClient = useQueryClient();
  const [page, setPageState] = useState(() =>
    readNumber(storageKey && `${storageKey}_page`, 1)
  );
  const [searchTerm, setSearchTerm] = useState("");
  const query = useDebounced(searchTerm.trim(), 300);
  const searching = query !== "" && !!search;

  const pageQuery = useQuery({
    queryKey: [key, "page", page, limit],
    queryFn: () => fetchPage(page, limit),
    placeholderData: keepPreviousData,
    refetchInterval: searching ? false : (refetchInterval ?? false),
  });

  const searchQuery = useQuery({
    queryKey: [key, "search", query],
    queryFn: () => search!(query),
    enabled: searching,
  });

  const totalPages = Math.max(1, pageQuery.data?.totalPages ?? 1);

  // Trang đang xem không còn dữ liệu (vừa xoá bản ghi cuối) -> lùi một trang.
  useEffect(() => {
    if (pageQuery.data && pageQuery.data.data.length === 0 && page > 1) {
      setPageState(Math.min(page - 1, totalPages));
    }
  }, [pageQuery.data, page, totalPages]);

  useEffect(() => {
    if (storageKey) localStorage.setItem(`${storageKey}_page`, String(page));
  }, [storageKey, page]);

  useEffect(() => {
    if (searchQuery.isError) toast.error("Lỗi tìm kiếm");
  }, [searchQuery.isError]);

  const active = searching ? searchQuery : pageQuery;

  return {
    items: (searching ? searchQuery.data : pageQuery.data?.data) ?? [],
    isLoading: active.isPending,
    isError: active.isError,
    retry: () => active.refetch(),
    searching,
    searchTerm,
    setSearchTerm,
    page,
    totalPages,
    setPage: (p: number) => {
      if (p >= 1 && p <= totalPages) setPageState(p);
    },
    /** Gọi sau khi thêm / sửa / xoá. */
    refresh: () => invalidateAll(queryClient),
  };
}
