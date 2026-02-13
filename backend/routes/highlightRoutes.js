import express from "express";
import {
  saveHighlight,
  getStudentHighlights
} from "../controllers/highlightController.js";

import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("Student"), saveHighlight);
router.get("/", protect, allowRoles("Student"), getStudentHighlights);

export default router;