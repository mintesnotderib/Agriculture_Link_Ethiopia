import express from "express";
import {
  createInquiry,
  getMyInquiries,
  updateInquiryStatus
} from "../controllers/inquiryController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", authorize("buyer"), createInquiry);
router.get("/my-inquiries", getMyInquiries);
router.patch("/:id/status", authorize("farmer"), updateInquiryStatus);

export default router;