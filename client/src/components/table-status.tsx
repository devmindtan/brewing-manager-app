import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { AlertCircle, Inbox, RotateCw } from "lucide-react";

interface Props {
  colSpan: number;
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  emptyText: string;
  onRetry?: () => void;
  /** Số dòng khung xám khi đang tải. */
  rows?: number;
}

// Các dòng thay thế nội dung bảng khi đang tải, lỗi, hoặc không có dữ liệu.
// Trả về null khi có dữ liệu để hiển thị.
export function TableStatus({
  colSpan,
  isLoading,
  isError,
  isEmpty,
  emptyText,
  onRetry,
  rows = 5,
}: Props) {
  if (isLoading) {
    return Array.from({ length: rows }, (_, i) => (
      <TableRow key={i} aria-hidden data-testid="row-loading">
        {Array.from({ length: colSpan }, (_, j) => (
          <TableCell key={j} className="px-4 py-3">
            <Skeleton className="h-5 w-full max-w-40" />
          </TableCell>
        ))}
      </TableRow>
    ));
  }
  if (isError) {
    return (
      <TableRow>
        <TableCell colSpan={colSpan} className="px-4 py-10 text-center">
          <div role="alert" className="flex flex-col items-center gap-2 text-destructive">
            <AlertCircle className="size-6" aria-hidden />
            <span>Không tải được dữ liệu. Kiểm tra kết nối tới server.</span>
            {onRetry && (
              <Button variant="outline" size="sm" onClick={onRetry}>
                <RotateCw className="size-4" /> Thử lại
              </Button>
            )}
          </div>
        </TableCell>
      </TableRow>
    );
  }
  if (isEmpty) {
    return (
      <TableRow>
        <TableCell colSpan={colSpan} className="px-4 py-10 text-center">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Inbox className="size-6" aria-hidden />
            <span>{emptyText}</span>
          </div>
        </TableCell>
      </TableRow>
    );
  }
  return null;
}
