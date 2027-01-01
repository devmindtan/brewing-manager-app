# Brewing Manager — hướng dẫn cho Claude

Ứng dụng quản lý nấu bia: nguyên liệu, nhà cung cấp, công thức, mẻ nấu, lô thành phẩm,
thống kê, nhật ký, người dùng (SUPER_ADMIN / ADMIN), cảm biến nhiệt độ ESP32.
`client/` React 19 + Vite + shadcn/ui · `server/` Express 5 + Prisma + PostgreSQL (local: embedded-postgres).

## Quy trình bắt buộc
Mọi tác vụ theo **docs/WORKFLOW.md** (cài đặt, các bước làm, quy ước code, định nghĩa "xong").
Việc dọn dẹp / nâng cấp đã lên kế hoạch nằm ở **docs/UPGRADE_PLAN.md** (làm theo thứ tự ở cuối file).
Tóm tắt:
- Tra graphify trước khi đọc file. Tách nhánh `feature/` `fix/` `refactor/` từ `develop`, PR vào `develop`;
  không commit/push thẳng lên `main` hay `develop`. Commit tiếng Việt theo mục 6 của WORKFLOW.md.
  Làm xong một tác vụ (đã qua `npm run check` và chạy thử) thì tự commit và push nhánh, không cần hỏi.
  Vẫn không push thẳng lên `main`/`develop`, không `push --force`.
- Server: dùng `prisma` từ `server/lib/prisma.ts`, lỗi controller qua `sendError` (`server/lib/http.ts`),
  router `export default` và gắn một lần trong `server/app.ts`.
- Đổi schema → tạo migration bằng `db:migrate:dev`, không sửa migration cũ.
- Trước khi báo xong: `npm run check` và `npm test` qua **và** đã chạy thử luồng trên database local (`npm run e2e` nếu đổi giao diện).
- Không commit `.env`, `server/.pgdata/`, `.tools/`. `server/build/` đã nằm trong `.gitignore` (sinh bởi `npm run build`, tự chạy trước `npm start`).
- Cần database: `npm run db:start` (chạy nền) rồi `npm run db:setup`. Tài khoản seed: admin / admin123.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

### Local tooling (this repo)
- graphify is installed in a project venv, not on PATH. Run it as `.tools/graphify-venv/Scripts/graphify.exe <cmd>` (e.g. `... update .`, `... query "..."`).
- The same venv has Playwright + Chromium for the `webapp-testing` skill: run scripts with `.tools/graphify-venv/Scripts/python.exe`.
- Re-create on a new machine: `py -3.14 -m venv .tools/graphify-venv` then `.tools/graphify-venv/Scripts/python.exe -m pip install "graphifyy[sql]==0.9.139" playwright` and `... -m playwright install chromium`.
- `server/build/` is generated output (gitignored) and is excluded from the graph (`.graphifyignore`).
