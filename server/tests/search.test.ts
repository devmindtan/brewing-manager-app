import { beforeEach, describe, expect, it } from "vitest";
import { matchesQuery } from "../services/tfidfService";
import { api, loginAs, resetDb } from "./helpers";
import { prisma } from "../lib/prisma";

const doc = (name: string, extra: Record<string, unknown> = {}) => ({
  id: 7,
  name,
  type: "Malt",
  ...extra,
});

describe("so khớp tìm kiếm", () => {
  it("không phân biệt dấu và hoa thường", () => {
    expect(matchesQuery("da lat", doc("Malt Đà Lạt"))).toBe(true);
    expect(matchesQuery("ĐÀ LẠT", doc("malt da lat"))).toBe(true);
  });

  it("gõ đầu từ vẫn khớp", () => {
    expect(matchesQuery("pil", doc("Malt Pilsner"))).toBe(true);
    expect(matchesQuery("malt pil", doc("Malt Pilsner"))).toBe(true);
  });

  it("không khớp thì loại", () => {
    expect(matchesQuery("qqxyz", doc("Malt Pilsner"))).toBe(false);
    expect(matchesQuery("lsner", doc("Hoa bia Saaz"))).toBe(false);
    expect(matchesQuery("   ", doc("Malt Pilsner"))).toBe(false);
  });

  it("tìm theo mã mẻ, tên bia và id", () => {
    const batch = { id: 12, code: "B01012701", beerName: "Mẻ Pilsner", name: undefined, type: undefined };
    expect(matchesQuery("b0101", batch as never)).toBe(true);
    expect(matchesQuery("pilsner", batch as never)).toBe(true);
    expect(matchesQuery("12", batch as never)).toBe(true);
  });
});

describe("API tìm kiếm", () => {
  let token: string;
  beforeEach(async () => {
    await resetDb();
    token = await loginAs();
    const supplier = await prisma.supplier.create({
      data: { name: "NCC", contactName: "A", phone: "0912345678" },
    });
    for (const name of ["Malt Pilsner", "Malt Munich", "Hoa bia Saaz"]) {
      await prisma.ingredient.create({
        data: { name, type: "Nguyên liệu", unit: "kg", quantity: 1, lowStockThreshold: 0, lastImportDate: new Date(), supplierId: supplier.id },
      });
    }
  });

  const search = (query: string) =>
    api().post("/api/search-ingredient").set("Authorization", `Bearer ${token}`).send({ query });

  it("chỉ trả bản ghi khớp, khớp nhất lên đầu", async () => {
    const res = await search("malt");
    expect(res.status).toBe(200);
    expect(res.body.map((i: { name: string }) => i.name).sort()).toEqual(["Malt Munich", "Malt Pilsner"]);
  });

  it("không khớp gì thì trả danh sách rỗng", async () => {
    const res = await search("qqxyzkhongco");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("thiếu từ khoá trả 400", async () => {
    expect((await search("")).status).toBe(400);
  });
});
