const express = require("express");
const URL = require("../models/url");

const router = express.Router();

// GET /:shortId → redirects to original URL
router.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { new: true }
  );

  if (!entry) return res.status(404).json({ error: "Short URL not found" });

  return res.redirect(entry.redirectURL);
});

module.exports = router;
