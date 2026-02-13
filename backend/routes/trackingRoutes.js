import express from "express";
import { protect, allowRoles } from "../middleware/authMiddleware.js";
import { trackArticle } from "../controllers/trackingContoller.js";

const router = express.Router();

router.post("/", protect, allowRoles("Student"), trackArticle);

export default router;