import express from "express";

import {
  getAdminStats,
  getAllUsers,
  updateUserStatus,
  getAllProducts,
  updateProductStatus,
  deleteProduct
} from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.use(authorize("admin"));

router.get("/stats", getAdminStats);

router.get("/users", getAllUsers);
router.patch("/users/:id/status", updateUserStatus);

router.get("/products", getAllProducts);
router.patch("/products/:id/status", updateProductStatus);
router.delete("/products/:id", deleteProduct);

export default router;