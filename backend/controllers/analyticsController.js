import Analytics from "../models/Analytics.js";

export const getTeacherAnalytics = async (req, res) => {

  // Article vs Views
const viewsPerArticle = await Analytics.aggregate([

  // 1️⃣ Group analytics by article
  {
    $group: {
      _id: "$articleId",
      totalViews: { $sum: "$views" },
      totalDuration: { $sum: "$duration" }
    }
  },

  // 2️⃣ Lookup article details
  {
    $lookup: {
      from: "articles",
      localField: "_id",
      foreignField: "_id",
      as: "article"
    }
  },

  // 3️⃣ Convert array to object
  { $unwind: "$article" },

  // 4️⃣ 🔥 FILTER ONLY LOGGED-IN TEACHER ARTICLES (ADD HERE)
  {
    $match: {
      "article.createdBy": req.user._id
    }
  },

  // 5️⃣ Replace _id with title
  {
    $project: {
      _id: "$article.title",
      totalViews: 1,
      totalDuration: 1
    }
  },

  // 6️⃣ Sort
  { $sort: { totalViews: -1 } }

]);

  // Category Distribution
  const categoryStats = await Analytics.aggregate([
    {
      $lookup: {
        from: "articles",
        localField: "articleId",
        foreignField: "_id",
        as: "article"
      }
    },
    { $unwind: "$article" },
    {
      $group: {
        _id: "$article.category",
        totalViews: { $sum: "$views" }
      }
    },
    { $sort: { totalViews: -1 } }
  ]);

  // Daily Trend
const dailyTrend = await Analytics.aggregate([

  // 1️⃣ Lookup article
  {
    $lookup: {
      from: "articles",
      localField: "articleId",
      foreignField: "_id",
      as: "article"
    }
  },

  { $unwind: "$article" },

  // 2️⃣ Filter teacher articles
  {
    $match: {
      "article.createdBy": req.user._id
    }
  },

  // 3️⃣ Group by date
  {
    $group: {
      _id: {
        $dateToString: {
          format: "%Y-%m-%d",
          date: "$createdAt"
        }
      },
      totalViews: { $sum: "$views" }
    }
  },

  { $sort: { _id: 1 } }

]);

  res.json({
    viewsPerArticle,
    categoryStats,
    dailyTrend
  });
};