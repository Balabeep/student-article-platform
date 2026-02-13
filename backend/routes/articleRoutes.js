import express from "express";
import {
  createArticle,
  getArticles,
  getSingleArticle,
  updateArticle,
  deleteArticle
} from "../controllers/articleController.js";

import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("Teacher"), createArticle);
router.get("/", protect, getArticles);
router.get("/:id", protect, getSingleArticle);
router.put("/:id", protect, allowRoles("Teacher"), updateArticle);
router.delete("/:id", protect, allowRoles("Teacher"), deleteArticle);

export default router;