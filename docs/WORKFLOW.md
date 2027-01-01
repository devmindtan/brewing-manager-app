# Quy trình phát triển — Brewing Manager

Tài liệu này là **nguồn duy nhất** về cách làm việc trong dự án. Mọi tác vụ (thêm tính năng,
sửa lỗi, tái cấu trúc) đều đi theo đúng các bước dưới đây để kết quả đồng nhất.

## 1. Cài đặt lần đầu

Yêu cầu: Node 22, Git. (Python 3.14 chỉ cần cho công cụ graphify / Playwright.)

```bash
npm run setup                     # cài dependency server + client, sinh Prisma Client
cp server/.env.example server/.env   # rồi đặt JWT_SECRET (xem hướng dẫn trong file)
npm run db:start                  # terminal 1: bật Postgres local (giữ terminal này mở)
npm run db:setup                  # chạy migration + tạo tài khoản SUPER_ADMIN (admin / admin123)
```

`client/.env` đã trỏ `VITE_BASE_URL` về `http://localhost:8080`.

## 2. Chạy hằng ngày

| Terminal | Lệnh | Ghi chú |
|---|---|---|
| 1 | `npm run db:start` | Postgres local ở cổng 5433, dữ liệu trong `server/.pgdata/` |
| 2 | `npm run dev:server` | API ở `http://localhost:8080/api` |
| 3 | `npm run dev:client` | Giao diện ở `http://localhost:5173` |

Khác: `npm run db:studio` (xem/sửa dữ liệu), `npm run db:reset` rồi `npm run db:start` +
`npm run db:setup` (làm lại database trống).

## 3. Quy trình cho một tác vụ

1. **Hiểu trước khi sửa.** Tra đồ thị code trước khi đọc file:
   `.tools/graphify-venv/Scripts/graphify.exe query "<câu hỏi>"`, hoặc `... callers <Tên>`.
   Xác định tác vụ đụng tới module nào (mục 4) và ở cả server lẫn client hay không.
2. **Tạo nhánh từ `develop`** (xem mục 6): `feature/<tên>`, `fix/<tên>` hoặc `refactor/<tên>`.
3. **Lên kế hoạch ngắn** nếu tác vụ sửa từ 3 file trở lên: liệt kê file sẽ đổi, API có đổi
   không, database có đổi không.
4. **Viết code theo quy ước ở mục 4.** Không trộn tái cấu trúc với thay đổi tính năng trong
   cùng một commit.
5. **Nếu đổi database:** sửa `server/prisma/schema.prisma` → `npm --prefix server run db:migrate:dev -- --name <ten_ngan>`
   → commit cả thư mục migration mới. Không sửa migration đã commit.
6. **Kiểm tra (bắt buộc):** `npm run check` (typecheck, lint, build) và `npm test` (test server) phải qua.
   Sửa logic server thì thêm/sửa test trong `server/tests/`.
7. **Chạy thử thật:** gọi API đã đổi; đổi giao diện thì chạy `npm run e2e` (cần db + server + client
   đang chạy) và thêm test vào `client/e2e/` cho luồng mới. Thử cả trường hợp lỗi (dữ liệu sai).
8. **Cập nhật đồ thị:** `npm run graph`.
9. **Commit và push** theo mục 6.
10. **Pull request** vào `develop`, tự review (`/code-review`) trước khi merge.

### Định nghĩa "xong"

- [ ] `npm run check` và `npm test` qua, không thêm lỗi lint mới
- [ ] Logic mới có test (server: `server/tests/`, giao diện: `client/e2e/`)
- [ ] Đã chạy thử luồng thay đổi trên database local, kể cả trường hợp lỗi
- [ ] Đổi schema thì có migration đi kèm
- [ ] Không commit `.env`, `server/.pgdata/`, `.tools/`
- [ ] Đồ thị graphify đã cập nhật
- [ ] Đã push nhánh và mở pull request vào `develop`

## 4. Cấu trúc và quy ước code

### Server (`server/`) — Express 5 + Prisma + PostgreSQL

```
index.ts            khởi động server (đọc .env, listen)
app.ts              tạo Express app, gắn mỗi router MỘT lần
routes/api_<x>.ts   khai báo đường dẫn → controller, `export default router`
controllers/        đọc req, validate bằng zod, gọi service, trả res
services/crud/, services/report/   truy vấn database (CRUD và thống kê)
services/           còn lại: log hoạt động, phân trang, nhiệt độ, gửi mail, tìm kiếm TF-IDF
middlewares/        verifyToken, verifySuperAdmin, verifyDevice, schema.ts (zod)
lib/                prisma.ts (client dùng chung), http.ts (sendError),
                    config.ts (biến môi trường), format.ts (formatVNDateTime)
prisma/             chỉ schema.prisma, migrations/, seed.ts
scripts/db.mjs      Postgres local (embedded-postgres)
```

Quy tắc:
- Luôn `import { prisma } from "../lib/prisma"` (đường dẫn tương đối). **Không** `new PrismaClient()`.
- Validate body bằng schema zod trong `middlewares/schema.ts`.
- Trong `catch` của controller dùng `sendError(res, e, "tenHandler")`: lỗi zod → 400, còn lại → 500.
  Mọi nhánh đều phải trả response.
- Thêm module mới: tạo `routes/api_<x>.ts` (export default router) rồi thêm một dòng
  `app.use("/api", xRouter)` trong `app.ts`.
- Đổi dữ liệu quan trọng thì ghi `logActivity(...)` như các module hiện có.
- **Xác thực:** mọi `/api/*` bắt buộc token (chặn chung trong `app.ts`). Route công khai phải
  thêm vào `PUBLIC_ROUTES` và tự có cách xác thực riêng (ví dụ thiết bị dùng `verifyDevice`).
  Route chỉ cho SUPER_ADMIN thêm `verifySuperAdmin`.
- **Không tin danh tính từ client:** người tạo / người thao tác lấy bằng `currentUserId(req)`,
  không đọc `createdById` hay `userId` từ body.
- Biến môi trường đọc qua `lib/config.ts`, không dùng `process.env` rải rác.
- ESP32 gửi nhiệt độ kèm header `x-device-key: <DEVICE_API_KEY>`.

### Client (`client/`) — React 19 + Vite + Tailwind + shadcn/ui

```
src/services/CRUD/CRUD_API_<X>.tsx   gọi API (qua `api` trong src/lib/api.ts)
src/pages/<X>Manager/                trang + modal Add/Update/Detail của module
src/hooks/                           usePagedList, useList, useSelection, useDebounced
src/components/table-status.tsx      dòng đang tải / lỗi / trống trong bảng
src/components/pagination-bar.tsx    thanh phân trang dùng chung
src/lib/                             api.ts, queryClient.ts, format.ts (ngày giờ), text.ts (so khớp)
src/components/ui/                   component shadcn (không sửa tay nếu không cần)
```

Quy tắc:
- Gọi API qua `api` trong `src/lib/api.ts` (tự gắn địa chỉ server và token, tự về trang đăng
  nhập khi gặp 401), không `import axios` trực tiếp.
- **Đọc dữ liệu bằng TanStack Query**, không `useEffect` + `useState` tự gọi API:
  danh sách có phân trang → `usePagedList` (kèm tìm kiếm qua server, tự lưu trang đang xem);
  danh sách tải một lần → `useList` (lọc ngay trên trình duyệt, không phân biệt dấu);
  dữ liệu khác → `useQuery` với `queryKey` bắt đầu bằng tên module.
- Sau khi thêm / sửa / xoá: gọi `list.refresh` (hay `invalidateAll()` trong `lib/queryClient.ts`).
  Nó đánh dấu mọi dữ liệu là cũ vì các module liên quan đến nhau (tạo mẻ trừ tồn kho).
- Bảng luôn có `<TableStatus>` để có trạng thái đang tải, lỗi (kèm Thử lại) và trống.
- Bản ghi đang mở trong modal chi tiết: `useSelection(list)` (tự cập nhật khi danh sách tải lại).
- Ngày giờ hiển thị bằng `formatDateTime` / `formatTime` trong `lib/format.ts`.
- Thông báo bằng `toast` (sonner); lấy thông điệp lỗi từ `error.response?.data?.message`;
  kiểu dữ liệu khai báo trong file service của module.

Giao diện: tối giản kiểu doanh nghiệp, chức năng trước trang trí.
- **Màu:** chỉ dùng token trong `src/index.css` (`bg-card`, `text-muted-foreground`, `border`,
  `text-success` / `text-warning` / `text-destructive` / `text-info` và bản `-soft`). Không viết
  màu cứng kiểu `text-gray-500`, `bg-blue-600`. Màu nhấn (`primary`, xanh hoa bia) chỉ cho nút
  chính, mục đang chọn, focus. Màu trạng thái chỉ khi mang nghĩa.
- **Đầu trang:** `<h1 className="text-xl font-semibold">` + một dòng mô tả `text-muted-foreground`
  bên trái; ô tìm kiếm và nút chính bên phải. Không dấu ":" sau tiêu đề, không `Separator`.
- **Bảng:** khung `mt-4 overflow-hidden rounded-md border bg-card`; cột số căn phải
  (`text-right`) và định dạng bằng `formatNumber` / `formatMoney`; trạng thái dùng `<StatusTag>`
  với tông từ `src/lib/status.ts`; nút trên dòng là `variant="ghost" size="sm"`.
- **Nút:** nút chính ghi đúng việc nó làm ("Thêm mẻ", "Lưu thay đổi"). Xoá / huỷ mở hộp xác nhận
  là nút viền chữ đỏ; chỉ nút xác nhận cuối mới đỏ đặc. Không emoji trên nút và nhãn.
- **Biểu đồ:** đếm theo ngày / tháng dùng biểu đồ cột; chuỗi đo liên tục (nhiệt độ) dùng vùng / đường.
- Chữ: IBM Plex Sans (đóng gói qua `@fontsource`, không cần mạng), cỡ gốc 15px.

## 5. Kiểm thử tự động

| Lệnh | Chạy gì | Cần gì |
|---|---|---|
| `npm test` | Vitest + Supertest gọi thẳng Express app (`server/tests/`) | Postgres local đang chạy (`npm run db:start`). Tự tạo và làm trống database riêng `brewing_manager_test`, không đụng dữ liệu dev |
| `npm run e2e` | Playwright trên trình duyệt thật (`client/e2e/`) | db + `dev:server` + `dev:client` đang chạy, đã `db:setup` (tài khoản admin / admin123) |

CI (`.github/workflows/ci.yml`) chạy cả ba việc (check, test server, e2e) cho mỗi PR vào
`develop`/`main`, dùng Postgres của GitHub Actions. PR chỉ merge khi CI xanh.

## 6. Git: nhánh, commit và push

### Mô hình nhánh

| Nhánh | Vai trò | Ai ghi vào |
|---|---|---|
| `main` | bản đang chạy thật (deploy) | chỉ nhận PR từ `develop` khi phát hành |
| `develop` | nơi gom mọi thay đổi đã xong | chỉ nhận PR từ nhánh tính năng |
| `feature/…` `fix/…` `refactor/…` `docs/…` | một tác vụ mỗi nhánh | người làm tác vụ |

Không commit hoặc push thẳng lên `main` hay `develop`. Không `push --force` lên hai nhánh này.

### Deploy server

Host chỉ cần: `npm ci` (hoặc `npm ci --omit=dev`) → `npm run db:migrate` → `npm start`.
`npm start` tự biên dịch (`prestart` = `tsc`) rồi chạy `build/index.js`; `build/` không nằm trong git.
Biến môi trường bắt buộc: `DATABASE_URL`, `JWT_SECRET`, `DEVICE_API_KEY`, `CORS_ORIGINS`.

### Các bước

```bash
# 1. Bắt đầu: lấy develop mới nhất rồi tách nhánh
git checkout develop
git pull origin develop
git checkout -b feature/ten-ngan-gon

# 2. Làm việc, commit nhỏ theo từng bước có ý nghĩa
git status                      # xem lại: không có .env, .pgdata, .tools
git add <đúng các file liên quan>   # tránh `git add .` mù
git commit

# 3. Trước khi push: cập nhật theo develop và kiểm tra lại
git fetch origin
git rebase origin/develop       # có xung đột thì sửa, `git add`, `git rebase --continue`
npm run check

# 4. Push và mở pull request vào develop
git push -u origin feature/ten-ngan-gon
gh pr create --base develop --fill   # hoặc tạo PR trên GitHub
```

Sau khi PR được merge: `git checkout develop && git pull` rồi xoá nhánh cũ (`git branch -d <nhánh>`).
Phát hành: mở PR `develop` → `main`.

### Viết commit

- Tiếng Việt, **dòng đầu ≤ 72 ký tự**, bắt đầu bằng động từ: `Thêm`, `Sửa`, `Cập nhật`, `Xoá`,
  `Tái cấu trúc`, `Tài liệu`. Ví dụ: `Sửa lỗi request treo khi tạo nhà cung cấp`.
- Dòng trống, rồi phần thân nói **vì sao** thay đổi và ảnh hưởng gì (API, database, giao diện).
- Mỗi commit chỉ một việc. Tái cấu trúc tách riêng khỏi thay đổi tính năng.
- Đổi schema thì migration nằm cùng commit với schema.
- `npm run check` phải qua trước mỗi lần push.

## 7. Công cụ

| Công cụ | Dùng khi | Lệnh |
|---|---|---|
| graphify | tìm code, hiểu liên kết giữa các file | `npm run graph`, `graphify query/callers/explain` |
| webapp-testing (Playwright) | kiểm thử giao diện tự động | `.tools/graphify-venv/Scripts/python.exe <script>` |
| frontend-design | thiết kế giao diện mới | skill trong Claude Code |
| Prisma Studio | xem dữ liệu local | `npm run db:studio` |
