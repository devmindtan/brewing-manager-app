export type Tone = "success" | "warning" | "danger" | "info" | "neutral";

// Tồn kho nguyên liệu: "Đủ" / "Sắp hết" / "Hết".
export const stockTone = (status?: string): Tone =>
  status === "Đủ" ? "success" : status === "Sắp hết" ? "warning" : status === "Hết" ? "danger" : "neutral";

// Trạng thái mẻ: "Đã hoàn thành" / "Đang thực hiện: Bước n" / "Sắp tới: Bước n" / "Đã hủy".
export const batchTone = (status?: string): Tone => {
  if (!status) return "neutral";
  if (status.startsWith("Đã hoàn thành")) return "success";
  if (status.startsWith("Đang thực hiện")) return "info";
  if (status.startsWith("Đã hủy")) return "danger";
  return "neutral";
};

// Nhật ký hoạt động: tên bảng và thao tác do server ghi bằng tiếng Anh.
const ENTITY_LABELS: Record<string, string> = {
  Batch: "Mẻ nấu",
  Ingredient: "Nguyên liệu",
  "Ingredient Import": "Nhập kho",
  IngredientCostHistory: "Giá nhập",
  Recipe: "Công thức",
  Supplier: "Nhà cung cấp",
  User: "Người dùng",
  Product: "Sản phẩm",
  BeerProduct: "Lô thành phẩm",
};
export const entityLabel = (entity: string) => ENTITY_LABELS[entity] ?? entity;

const ACTIONS: Record<string, { label: string; tone: Tone }> = {
  create: { label: "Thêm", tone: "success" },
  update: { label: "Sửa", tone: "info" },
  delete: { label: "Xóa", tone: "danger" },
  cancel: { label: "Hủy", tone: "warning" },
};
export const actionInfo = (action: string) =>
  ACTIONS[action?.toLowerCase()] ?? { label: action, tone: "neutral" as Tone };
