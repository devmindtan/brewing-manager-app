import express from "express";
import {
  handleCreateNewSupplier,
  handleGetAllSuppliers,
  handleGetSupplierById,
  handleUpdateSupplierById,
  handleDeleteSupplierById,
} from "../controllers/CRUD_Controllers/CRUD_supplier";
const router = express.Router();

router.post(
  "/supplier",
  handleCreateNewSupplier
);

router.get(
  "/suppliers",
  handleGetAllSuppliers
);

router.get(
  "/supplier/:id",
  handleGetSupplierById
);

router.put(
  "/supplier/:id",
  handleUpdateSupplierById
);

router.delete(
  "/supplier/:id",
  handleDeleteSupplierById
);

export default router;
