import { beforeEach, describe, expect, it } from "vitest";
import { api, loginAs, resetDb } from "./helpers";
import { prisma } from "../lib/prisma";

const DEVICE = { "x-device-key": "test-device-key" };
let token: string;
const auth = () => ({ Authorization: `Bearer ${token}` });

async function createBatch(code: string) {
  const user = await prisma.user.findFirstOrThrow();
  const recipe =
    (await prisma.recipe.findFirst()) ??
    (await prisma.recipe.create({ data: { name: "Pilsner", createdById: user.id } }));
  return prisma.batch.create({
    data: { code, beerName: `Mẻ ${code}`, volume: 60, createdById: user.id, recipeId: recipe.id },
  });
}

beforeEach(async () => {
  await resetDb();
  token = await loginAs();
});

describe("nhiệt độ ESP32", () => {
  it("số đo được lưu vào database, không giữ trong RAM", async () => {
    // Ghi thẳng vào DB (như thể server vừa khởi động lại): API vẫn đọc được.
    await prisma.temperatureLog.create({ data: { temperature: 66.5 } });
    const res = await api().get("/api/latest-temp").set(auth());
    expect(res.status).toBe(200);
    expect(res.body.temperature).toBe("66.5");
  });

  it("cảm biến gửi không kèm mẻ: lưu, giá trị mới nhất là số vừa gửi", async () => {
    for (const t of ["20", "21.5", "23"]) {
      const r = await api().get(`/api/temp-water-test?temp=${t}`).set(DEVICE);
      expect(r.status).toBe(200);
    }
    expect(await prisma.temperatureLog.count()).toBe(3);
    const res = await api().get("/api/latest-temp").set(auth());
    expect(res.body.temperature).toBe("23");
    expect(res.body.batchId).toBeNull();
  });

  it("gửi kèm mẻ: lịch sử của mẻ chỉ có số đo của mẻ đó, theo thời gian", async () => {
    const a = await createBatch("A1");
    const b = await createBatch("B1");
    await api().get(`/api/temp-water-test?temp=60&batchId=${a.id}`).set(DEVICE);
    await api().post("/api/temp-water-test").set(DEVICE).send({ temperature: 65, batchId: a.id });
    await api().get(`/api/temp-water-test?temp=10&batchId=${b.id}`).set(DEVICE);

    const res = await api().get(`/api/temps?batchId=${a.id}`).set(auth());
    expect(res.status).toBe(200);
    expect(res.body.data.data.map((l: { temperature: number }) => l.temperature)).toEqual([60, 65]);

    const latestA = await api().get(`/api/latest-temp?batchId=${a.id}`).set(auth());
    expect(latestA.body.temperature).toBe("65");
  });

  it("chưa có số đo nào thì trả 404", async () => {
    expect((await api().get("/api/latest-temp").set(auth())).status).toBe(404);
  });

  it("từ chối dữ liệu sai, không lưu gì", async () => {
    for (const q of ["", "?temp=abc", "?temp=999", "?temp=25&batchId=xyz"]) {
      const r = await api().get(`/api/temp-water-test${q}`).set(DEVICE);
      expect(r.status, q).toBe(400);
    }
    const missing = await api().get("/api/temp-water-test?temp=25&batchId=9999").set(DEVICE);
    expect(missing.status).toBe(404);
    expect(await prisma.temperatureLog.count()).toBe(0);
  });
});
