import Highlight from "../models/Highlight.js";

export const saveHighlight = async (req, res) => {
  const { articleId, text, note } = req.body;

  const highlight = await Highlight.create({
    studentId: req.user._id,
    articleId,
    text,
    note
  });

  res.json(highlight);
};

export const getStudentHighlights = async (req, res) => {
  const highlights = await Highlight.find({
    studentId: req.user._id
  }).populate("articleId", "title");

  res.json(highlights);
};