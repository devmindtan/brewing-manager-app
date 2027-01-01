import express from "express";
import cors from "cors";
import { CORS_ORIGINS } from "./lib/config";
import { verifyToken } from "./middlewares/verifyToken";

import ingredientRouter from "./routes/api_ingredient";
import ingredientImportRouter from "./routes/api_ingredient_import";
import batchRouter from "./routes/api_batch";
import recipeRouter from "./routes/api_recipe";
import activityLogRouter from "./routes/api_activity_log";
import searchRouter from "./routes/api_search";
import userRouter from "./routes/api_user";
import sendEmailRouter from "./routes/api_send_email";
import supplierRouter from "./routes/api_supplier";
import beerProductRouter from "./routes/api_beer_product";
import productRouter from "./routes/api_product";
import temperatureRouter from "./routes/api_temperature";

export const app = express();

if (CORS_ORIGINS.length === 0) {
  console.warn("CORS_ORIGINS trống: đang cho phép mọi origin gọi API.");
}
app.use(cors(CORS_ORIGINS.length ? { origin: CORS_ORIGINS } : undefined));
app.use(express.json());

// Đường dẫn không cần đăng nhập. Endpoint của thiết bị tự kiểm tra khoá
// (middlewares/verifyDevice.ts) ngay trong router của nó.
const PUBLIC_ROUTES = new Set([
  "POST /user-login",
  "GET /temp-water-test", // ESP32 gửi nhiệt độ qua ?temp=
  "POST /temp-water-test", // ESP32 ghi log nhiệt độ theo mẻ
]);

// Mọi API còn lại bắt buộc token hợp lệ.
app.use("/api", (req, res, next) => {
  if (req.method === "OPTIONS" || PUBLIC_ROUTES.has(`${req.method} ${req.path}`)) {
    return next();
  }
  return verifyToken(req, res, next);
});

// Mỗi router được gắn đúng một lần. Thứ tự giữ nguyên như trước khi tái cấu trúc.
app.use("/api", ingredientRouter);
app.use("/api", ingredientImportRouter);
app.use("/api", batchRouter);
app.use("/api", recipeRouter);
app.use("/api", activityLogRouter);
app.use("/api", searchRouter);
app.use("/api", userRouter);
app.use("/api", sendEmailRouter);
app.use("/api", supplierRouter);
app.use("/api", beerProductRouter);
app.use("/api", productRouter);
app.use("/api", temperatureRouter); // cảm biến nhiệt độ ESP32
