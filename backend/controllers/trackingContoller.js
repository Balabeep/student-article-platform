import Analytics from "../models/Analytics.js";

export const trackArticle = async (req, res) => {
  const { articleId, duration } = req.body;

  let record = await Analytics.findOne({
    articleId,
    studentId: req.user._id
  });

  if (record) {
    record.views += 1;
    record.duration += duration;
    await record.save();
  } else {
    await Analytics.create({
      articleId,
      studentId: req.user._id,
      views: 1,
      duration
    });
  }

  res.json({ message: "Tracking updated" });
};