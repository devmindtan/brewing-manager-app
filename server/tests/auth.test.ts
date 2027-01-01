import { beforeEach, describe, expect, it } from "vitest";
import { api, createUser, loginAs, resetDb } from "./helpers";

beforeEach(resetDb);

describe("xác thực API", () => {
  it("từ chối request không có token", async () => {
    const res = await api().get("/api/suppliers");
    expect(res.status).toBe(401);
  });

  it("từ chối token giả", async () => {
    const res = await api()
      .get("/api/suppliers")
      .set("Authorization", "Bearer abc.def.ghi");
    expect(res.status).toBe(401);
  });

  it("đăng nhập sai mật khẩu không trả token", async () => {
    await createUser("admin", "admin123");
    const res = await api()
      .post("/api/user-login")
      .send({ username: "admin", password: "sai" });
    expect(res.body.token).toBeFalsy();
  });

  it("đăng nhập đúng trả token dùng được", async () => {
    const token = await loginAs();
    expect(token).toBeTruthy();
    const res = await api()
      .get("/api/suppliers")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
  });

  it("ADMIN thường không xem được danh sách user", async () => {
    const token = await loginAs("nhanvien", "ADMIN");
    const res = await api()
      .get("/api/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(403);
  });

  it("DB chưa có user vẫn không cho tạo user mà không đăng nhập", async () => {
    const res = await api().post("/api/create-user").send({
      username: "hacker",
      password: "123456",
      role: "SUPER_ADMIN",
      phone: "0",
    });
    expect(res.status).toBe(401);
  });
});

describe("thiết bị ESP32", () => {
  it("thiếu hoặc sai khoá thiết bị bị từ chối", async () => {
    expect((await api().get("/api/temp-water-test?temp=25")).status).toBe(401);
    expect(
      (await api().get("/api/temp-water-test?temp=25").set("x-device-key", "sai"))
        .status
    ).toBe(401);
  });

  it("đúng khoá thì gửi được, giao diện đọc được giá trị mới nhất", async () => {
    const sent = await api()
      .get("/api/temp-water-test?temp=25")
      .set("x-device-key", "test-device-key");
    expect(sent.status).toBe(200);

    const token = await loginAs();
    const latest = await api()
      .get("/api/latest-temp")
      .set("Authorization", `Bearer ${token}`);
    expect(latest.status).toBe(200);
    expect(String(latest.body.temperature)).toBe("25");
  });
});
