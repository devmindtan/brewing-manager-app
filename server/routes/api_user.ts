import express from "express";
import { verifyToken } from "../middlewares/verifyToken";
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

// Chỉ SUPER_ADMIN mới được tạo user
router.post(
  "/create-user",
  verifyToken,
  verifySuperAdmin,
  handleCreateNewUser
);

router.post("/user-login", handleUserLogin);

router.get(
  "/users",
  verifyToken,
  verifySuperAdmin,
  handleGetAllUsers
);

router.get(
  "/user/:id",
  verifyToken,
  verifySuperAdmin,
  handleGetUserById
);

router.put(
  "/update-user/:id",
  verifyToken,
  verifySuperAdmin,
  handleUpdateUserById
);

router.delete(
  "/delete-user/:id",
  verifyToken,
  verifySuperAdmin,
  handleDeleteUserById
);

export default router;
