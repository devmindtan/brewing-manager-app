import { stockTone } from "@/lib/status";

// Màu badge tồn kho trong modal chi tiết, cùng bảng màu với StatusTag.
const STOCK_BADGE = {
  success: "bg-success-soft text-success hover:bg-success-soft",
  warning: "bg-warning-soft text-warning hover:bg-warning-soft",
  danger: "bg-danger-soft text-destructive hover:bg-danger-soft",
  info: "bg-info-soft text-info hover:bg-info-soft",
  neutral: "bg-muted text-muted-foreground hover:bg-muted",
} as const;

export const getBadgeClass = (status: string) => STOCK_BADGE[stockTone(status)];
