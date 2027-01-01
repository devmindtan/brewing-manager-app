import express from "express";
import { verifySuperAdmin } from "../middlewares/verifySuperAdmin ";
import {
  handleCreateNewUser,
  handleUserLogin,
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
} from "../controllers/CRUD_Controllers/CRUD_user";
const router = express.Router();

// Đăng nhập kiểm tra chung ở app.ts; các route dưới đây chỉ dành cho SUPER_ADMIN.
router.post(
  "/create-user",
  verifySuperAdmin,
  handleCreateNewUser
);

router.post("/user-login", handleUserLogin);

router.get(
  "/users",
  verifySuperAdmin,
  handleGetAllUsers
);

router.get(
  "/user/:id",
  verifySuperAdmin,
  handleGetUserById
);

router.put(
  "/update-user/:id",
  verifySuperAdmin,
  handleUpdateUserById
);

router.delete(
  "/delete-user/:id",
  verifySuperAdmin,
  handleDeleteUserById
);

export default router;
