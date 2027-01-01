import { useState } from "react";

// Bản ghi đang mở trong modal chi tiết. Khi danh sách được tải lại (sau khi
// thêm / sửa), các trường trong danh sách được cập nhật vào bản ghi đang chọn;
// trường chỉ có ở API chi tiết được giữ nguyên.
export function useSelection<T extends { id?: number }>(items: T[] | undefined) {
  const [selected, setSelected] = useState<T | null>(null);
  const fresh =
    selected?.id != null ? items?.find((i) => i.id === selected.id) : undefined;
  const current = selected && fresh ? { ...selected, ...fresh } : selected;
  return [current, setSelected] as const;
}
