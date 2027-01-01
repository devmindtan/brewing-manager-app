// Chuẩn hoá để so khớp tiếng Việt: bỏ dấu, đ -> d, chữ thường.
export const normalizeText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();

// Gom các giá trị chữ / số của bản ghi (kể cả object lồng nhau như supplier.name).
const collect = (value: unknown, out: string[], depth = 0) => {
  if (value == null || depth > 2) return;
  if (typeof value === "string" || typeof value === "number") out.push(String(value));
  else if (Array.isArray(value)) value.forEach((v) => collect(v, out, depth + 1));
  else if (typeof value === "object")
    Object.values(value).forEach((v) => collect(v, out, depth + 1));
};

// Bản ghi khớp khi mọi từ đã gõ đều xuất hiện ở đâu đó trong bản ghi.
export const matchesText = (item: unknown, query: string) => {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const parts: string[] = [];
  collect(item, parts);
  const text = normalizeText(parts.join(" "));
  return words.every((w) => text.includes(w));
};
