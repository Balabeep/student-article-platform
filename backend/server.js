import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import highlightRoutes from "./routes/highlightRoutes.js";
import trackingRoutes from "./routes/trackingRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/student/highlights", highlightRoutes);
app.use("/api/tracking", trackingRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));