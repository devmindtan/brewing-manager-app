import express from "express";
import cors from "cors";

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
import temperatureRouter from "./routes/test/test_api";

export const app = express();

app.use(cors());
app.use(express.json());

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
