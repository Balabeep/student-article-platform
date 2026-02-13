import mongoose from "mongoose";

const highlightSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    articleId: { type: mongoose.Schema.Types.ObjectId, ref: "Article" },
    text: String,
    note: String
  },
  { timestamps: true }
);

export default mongoose.model("Highlight", highlightSchema);