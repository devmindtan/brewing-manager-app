# Kế hoạch dọn dẹp và nâng cấp

Lập ngày 2027-01-01 sau khi tái cấu trúc (nhánh `refactor/local-db-workflow`). Mỗi mục có
**bằng chứng** (số liệu đo trên code hiện tại), **việc cần làm** và **cách kiểm tra**.
Mỗi giai đoạn là một hoặc vài nhánh/PR riêng theo [WORKFLOW.md](WORKFLOW.md).

Ưu tiên: 🔴 rủi ro thật, làm trước · 🟠 nợ kỹ thuật làm chậm phát triển · 🟢 nâng cấp trải nghiệm.

---

## Giai đoạn 1 — Bảo mật và đúng đắn 🔴 ✅ Đã làm (nhánh `fix/api-auth`)

Cần làm trước khi đưa dữ liệu thật lên, vì hiện ai biết địa chỉ API cũng đọc/sửa/xoá được dữ liệu.

| # | Vấn đề (bằng chứng) | Việc cần làm |
|---|---|---|
| 1.1 | Chỉ `routes/api_user.ts` dùng `verifyToken`; 11/12 file route còn lại không yêu cầu đăng nhập. | Gắn `verifyToken` cho mọi router trong `app.ts` trừ `/user-login` và endpoint của ESP32. |
| 1.2 | `createdById` lấy từ body do client gửi (batch, recipe, beer product, nhập kho) → giả mạo được người tạo. | Lấy từ `req.user.id` sau khi xác thực; bỏ trường này khỏi schema zod. |
| 1.3 | Khoá JWT mặc định viết cứng ở 2 nơi (`verifyToken.ts`, `CRUD_user_service.ts`). | Tạo `lib/config.ts` đọc env một chỗ; thiếu `JWT_SECRET` thì server dừng khi khởi động. **Kiểm tra môi trường deploy đã đặt `JWT_SECRET` trước khi merge.** |
| 1.4 | Khi bảng User trống, `verifyToken` cho qua mọi request. | Chỉ cho phép tạo tài khoản đầu tiên; hoặc bỏ hẳn, dùng `npm run db:seed`. |
| 1.5 | Endpoint ESP32 (`/temp-water-test`, `/temps`) không xác thực; `GET ?temp=` ghi đè giá trị nhiệt độ mới nhất. | Khoá thiết bị riêng (`DEVICE_API_KEY` qua header `x-device-key`). *Đã làm; vẫn giữ `GET ?temp=` để không phá firmware hiện có — chuyển hẳn sang `POST` khi cập nhật firmware.* |
| 1.6 | `cors()` mở cho mọi origin (cấu hình cũ bị comment). | Đọc danh sách origin từ env `CORS_ORIGINS`. |

Phía client đi kèm 1.1: tạo một axios instance (mục 2.1) tự gắn token, tự đăng xuất khi gặp 401.

Làm thêm: sửa kiểm tra "không được tự xoá chính mình" khi xoá user — trước đây đọc `Number(req.body)` (luôn `NaN`) nên không bao giờ có tác dụng; giờ lấy từ token.

**Kiểm tra:** gọi API không có token → 401; có token → 200; thử luồng tạo mẻ nấu trên UI,
`createdBy` đúng người đăng nhập; ESP32 gửi thiếu key → 401.

---

## Giai đoạn 2 — Dọn code thừa, gom code lặp 🟠 ✅ Đã làm (nhánh `refactor/cleanup`, 2.4 ở `refactor/remove-server-build`)

| # | Vấn đề (bằng chứng) | Việc cần làm |
|---|---|---|
| 2.1 ✅ | 18 file service client tự khai báo `BASE_URL`; 5 chỗ tự gắn header token; 10 chỗ đọc `localStorage.getItem("token")`. | `src/lib/api.ts`: một axios instance (`baseURL`, interceptor token + 401). Các file `CRUD_API_*` chỉ còn gọi `api.get(...)`. |
| 2.2 ✅ | Gói không dùng — client: `date-fns`, `tailwindcss-animate` (Tailwind 4 không đọc `tailwind.config.ts`); server: `axios`, `body-parser`. | Gỡ gói; xoá `tailwind.config.ts` (xác nhận giao diện không đổi bằng ảnh chụp Playwright trước/sau). |
| 2.3 ✅ | 3 bộ icon: `lucide-react` (15 file), `react-icons` (10), `@tabler/icons-react` (2). | Chuẩn hoá về `lucide-react` (bộ shadcn dùng), gỡ 2 gói kia. |
| 2.4 ✅ | `server/build/` (JS biên dịch cũ, thiếu module supplier/product) nằm trong git. | Xoá khỏi git, thêm vào `.gitignore`. Không cần biết host chạy lệnh gì: `prestart` tự chạy `tsc` trước `npm start`; `typescript`, `prisma`, `@types/*` chuyển sang `dependencies` để host chỉ cài gói production (`npm ci --omit=dev`) vẫn biên dịch được. Đã thử trên bản sao sạch chỉ cài gói production. |
| 2.5 ✅ | Tên file lỗi: `middlewares/verifySuperAdmin .ts` (có dấu cách), `controllers/search_IF-IDF.ts` (TF-IDF), `controllers/test.ts` + `routes/test/` là code cảm biến thật. | Đổi tên: `verifySuperAdmin.ts`, `search_tfidf.ts`, `temperature.ts` / `api_temperature.ts`. |
| 2.6 ✅ | 8 chỗ controller lặp cùng đoạn `toLocaleString("vi-VN", {...})`; 14 `console.log` ở client, 18 ở server. | `lib/format.ts` `formatVNDateTime()`; bỏ log debug. |
| 2.7 ✅ | Thư mục `server/prisma/` chứa cả service lẫn schema, dễ nhầm. | Chuyển `prisma/CRUD_Services`, `prisma/Report_Services` → `services/`; `prisma/` chỉ còn schema, migration, seed. |

**Kiểm tra:** `npm run check`; bộ Playwright đi qua 11 trang không lỗi; ảnh chụp trước/sau
giống nhau ở các mục chỉ dọn code.

---

## Giai đoạn 3 — Kiểm thử tự động 🟠 ✅ Đã làm (nhánh `test/automated-tests`)

Hiện **không có test nào**; mọi kiểm tra đang làm bằng tay.

| # | Việc cần làm |
|---|---|
| 3.1 | Server: Vitest + Supertest gọi thẳng `app` (đã tách ở `app.ts`) trên database local riêng cho test. Bắt đầu từ đăng nhập, tạo/sửa mẻ nấu, nhập kho (trừ tồn kho). |
| 3.2 | Đưa 2 script Playwright đã viết (đi qua mọi trang, tạo nhà cung cấp) vào `client/e2e/`, thêm lệnh `npm run e2e`. |
| 3.3 | GitHub Actions: chạy `npm run check` + test server cho mỗi PR vào `develop`. |

---

## Giai đoạn 4 — Nâng cấp trải nghiệm 🟢 ✅ Đã làm 4.1–4.6 (nhánh `feature/ux-upgrade`, `feature/ui-redesign`)

| # | Vấn đề (bằng chứng) | Việc cần làm |
|---|---|---|
| 4.1 ✅ | 0 trang có trạng thái đang tải; bảng trống và đang tải trông giống nhau. | Skeleton khi tải, thông báo rõ khi trống / khi lỗi. |
| 4.2 ✅ | Mỗi trang tự `useEffect` + `useState` để gọi API; 6 cảnh báo `exhaustive-deps`; không có cache. | Dùng TanStack Query: tự cache, tự tải lại sau khi thêm/sửa, hết cảnh báo deps. |
| 4.3 ✅ | Thẻ "Áp suất" và "pH" ở trang Thống kê mẻ luôn trống (chưa có cảm biến). | Ẩn cho đến khi có dữ liệu, hoặc hiện "Chưa kết nối cảm biến". |
| 4.4 ✅ | File quá dài: `CRUD_batch_service.ts` 693 dòng, `UpdateRecipeModal.tsx` 608, `DashboardBatchManager.tsx` 469. | Tách theo trách nhiệm (form, bảng, biểu đồ, truy vấn) khi sửa tới từng file, không tách đồng loạt. |
| 4.5 ✅ | Nhiệt độ ESP32 giữ "giá trị mới nhất" trong biến RAM của server (mất khi khởi động lại). | Đọc bản ghi mới nhất từ bảng `TemperatureLog`; cân nhắc đẩy thời gian thực (SSE) cho trang thống kê. |
| 4.6 ✅ | Giao diện dùng mặc định của shadcn, chưa có bản sắc riêng. | Thiết kế lại theo hướng người dùng chọn (skill `frontend-design`), làm sau cùng khi dữ liệu và luồng đã ổn định. |

Kết quả giai đoạn 4:
- 4.1, 4.2: 9 trang đọc dữ liệu bằng TanStack Query (`usePagedList`, `useList`, `useQuery`); mọi bảng
  có trạng thái đang tải / lỗi + Thử lại / trống; 0 cảnh báo lint. Sửa kèm: trang Mẻ gọi API mỗi
  1 giây và ghi đè kết quả tìm kiếm (nay 10 giây, dừng khi đang tìm); 5 ô tìm kiếm không hoạt động
  (4 trang nay lọc được, trang Nhật ký bỏ ô vì server chưa hỗ trợ); Nhật ký dùng chung khoá
  `batch_page` với trang Mẻ; API tìm kiếm trả về mọi bản ghi kể cả không khớp.
- 4.3: thẻ "Cảm biến khác" ghi rõ "Chưa kết nối cảm biến" cho áp suất và pH.
- 4.4: đã tách `DashboardBatchManager.tsx` (469 dòng) thành TemperatureCard, SensorPendingCard,
  MonthlyBatchStats. Hai file còn lại: xem dòng 4.4 bên dưới.
- 4.4 (nhánh `refactor/split-large-files`): `CRUD_batch_service.ts` 693 → 314 dòng; tách ra
  `batch/status.ts` (trạng thái mẻ), `batch/create.ts` (mã mẻ, lịch các bước, trừ kho), `batch/include.ts`
  (include dùng chung, đánh dấu công thức đã xoá). Viết 9 test chốt hành vi trước khi tách.
  `UpdateRecipeModal.tsx` + `AddNewRecipeModal.tsx` 1077 → 229 dòng, dùng chung `RecipeFormBody`,
  `RecipeIngredientsEditor`, `RecipeStepsEditor`, `recipeForm.ts`. Sửa kèm: ghi chú công thức không
  hiện ở danh sách / chi tiết và không lưu khi sửa (client dùng `notes`, DB là `note`); số thứ tự bước
  tự tăng nên không trùng; một nguyên liệu không chọn được hai lần; thêm công thức báo lỗi server
  thay vì lỗi không bắt. Test e2e mới cho luồng thêm → sửa công thức.
- 4.5: mọi số đo lưu vào `TemperatureLog` (`batchId` cho phép trống, migration
  `temperature_log_optional_batch`); ESP32 gửi thêm `&batchId=` để gắn vào mẻ. Biểu đồ trước đây
  luôn lấy mẻ số 1, nay có ô chọn mẻ. Chưa làm SSE: tải lại 10 giây là đủ cho nhiệt độ nước.
- 4.6 (nhánh `feature/ui-redesign`): tối giản kiểu doanh nghiệp theo yêu cầu. Bộ token màu (một màu
  nhấn xanh hoa bia, màu trạng thái chỉ khi mang nghĩa), IBM Plex Sans, bảng dày dòng căn phải cột
  số, `StatusTag` cho trạng thái mẻ / tồn kho / thao tác nhật ký, dải chỉ số ở trang Tổng quan,
  biểu đồ cột cho số đếm. Bỏ emoji, nút màu đặc, dòng trang trí, ô "Chọn workspace" mẫu (Acme).
  Sửa kèm: đăng nhập bằng Enter, không lưu token rỗng khi sai mật khẩu, báo lỗi tại chỗ; nhật ký
  hiện mô tả và tên bảng tiếng Việt; biểu đồ theo ngày cộng dồn các mẻ cùng ngày; trả lại viền
  focus cho menu tài khoản. Quy chuẩn ghi ở WORKFLOW.md mục 4.

---

## Thứ tự đề xuất

1. Giai đoạn 1 (bảo mật): 1.1 → 1.2 → 1.3 cùng mục 2.1 phía client, vì client phải gửi token
   trước khi server bắt buộc token.
2. Giai đoạn 2 theo từng mục nhỏ, mỗi mục một PR.
3. Giai đoạn 3 song song từ sau giai đoạn 1: viết test cho phần vừa sửa.
4. Giai đoạn 4 khi đã có test bảo vệ.
