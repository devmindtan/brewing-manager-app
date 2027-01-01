// Local PostgreSQL for development (embedded-postgres: real Postgres binaries
// shipped in node_modules, no admin rights, no Docker).
//
//   npm run db:start   start the cluster (creates it on first run) and keep it
//                      running until Ctrl+C
//   npm run db:reset   delete the local data directory (all local data is lost)
//
// Connection settings come from server/.env (LOCAL_DB_* vars, see .env.example).
import EmbeddedPostgres from "embedded-postgres";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(serverDir, ".env"), quiet: true });

const dataDir = path.join(serverDir, ".pgdata");
const port = Number(process.env.LOCAL_DB_PORT || 5433);
const user = process.env.LOCAL_DB_USER || "brewing";
const password = process.env.LOCAL_DB_PASSWORD || "brewing";
const database = process.env.LOCAL_DB_NAME || "brewing_manager";

const command = process.argv[2];

if (command === "reset") {
  if (existsSync(dataDir)) {
    rmSync(dataDir, { recursive: true, force: true });
    console.log(`Đã xoá dữ liệu local: ${dataDir}`);
  } else {
    console.log("Chưa có dữ liệu local, không cần xoá.");
  }
  process.exit(0);
}

if (command !== "start") {
  console.error("Cách dùng: node scripts/db.mjs <start|reset>");
  process.exit(1);
}

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  port,
  user,
  password,
  persistent: true,
  // Windows mặc định tạo cluster WIN1252, không lưu được tiếng Việt.
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  onLog: () => {},
  onError: (e) => console.error(String(e)),
});

const isNew = !existsSync(path.join(dataDir, "PG_VERSION"));
if (isNew) {
  console.log("Khởi tạo cluster Postgres local lần đầu...");
  await pg.initialise();
}
await pg.start();
if (isNew) {
  await pg.createDatabase(database);
  console.log(`Đã tạo database "${database}".`);
}

console.log(
  `Postgres local đang chạy: postgresql://${user}:***@localhost:${port}/${database}`
);
console.log("Nhấn Ctrl+C để dừng.");

let stopping = false;
const stop = async () => {
  if (stopping) return;
  stopping = true;
  await pg.stop();
  console.log("Đã dừng Postgres local.");
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
// Keep the process alive while the cluster runs.
setInterval(() => {}, 1 << 30);
