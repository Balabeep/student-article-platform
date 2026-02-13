import Article from "../models/Article.js";


// CREATE ARTICLE (Teacher only)
export const createArticle = async (req, res) => {
  try {
    if (req.user.role !== "Teacher") {
      return res.status(403).json({ message: "Only teachers can create articles" });
    }

    const article = await Article.create({
      title: req.body.title,
      category: req.body.category,
      contentBlocks: req.body.contentBlocks,
      createdBy: req.user._id
    });

    res.status(201).json(article);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL ARTICLES (Student + Teacher)
export const getArticles = async (req, res) => {
  try {
    const { category, keyword } = req.query;

    let filter = {};

    if (category)
      filter.category = new RegExp(`^${category}$`, "i");

    if (keyword)
      filter.title = { $regex: keyword, $options: "i" };

    const articles = await Article.find(filter)
      .populate("createdBy", "name role")
      .sort({ createdAt: -1 });

    res.json(articles);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SINGLE ARTICLE
export const getSingleArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate("createdBy", "name role");

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    res.json(article);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE ARTICLE (Only creator teacher)
export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    if (req.user.role !== "Teacher" || article.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updated = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE ARTICLE (Only creator teacher)
export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    if (req.user.role !== "Teacher" || article.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await article.deleteOne();

    res.json({ message: "Article deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};