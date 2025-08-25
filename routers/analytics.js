const express = require("express");
const URL = require("../models/url");

const router = express.Router();

// GET /analytics/:shortId → returns visit history
router.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;
  const entry = await URL.findOne({ shortId });

  if (!entry) return res.status(404).json({ error: "Short URL not found" });

  return res.json({
    totalClicks: entry.visitHistory.length,
    analytics: entry.visitHistory
  });
});

module.exports = router;
