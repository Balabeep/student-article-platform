import express from "express";
import { getTeacherAnalytics } from "../controllers/analyticsController.js";
import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, allowRoles("Teacher"), getTeacherAnalytics);

export default router;