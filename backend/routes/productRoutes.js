
import express from "express";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getMyProducts
} from "../controllers/productController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getProducts);

// Farmer routes — before /:id
router.get(
  "/my-products",
  protect,
  authorize("farmer"),
  getMyProducts
);

router.post(
  "/",
  protect,
  authorize("farmer"),
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  protect,
  authorize("farmer"),
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorize("farmer"),
  deleteProduct
);

// Single product — keep this last
router.get("/:id", getProductById);

export default router;
