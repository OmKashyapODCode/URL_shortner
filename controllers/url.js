const shortid = require("shortid");
const URL = require("../models/url"); //model

async function handleGenerateNewShortUrl(req, res) {
  const body = req.body;
  // check unique url or not
  const existingUrl = await URL.findOne({ redirectURL: body.url });
  if (existingUrl) {
    return res.status(400).send({ message: "URL already exists" });
  }
  if (!body.url) {
    res.status(400).json({ message: "redirectURL is required" });
  }
  const shortId = shortid();
  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitHistory: [],
  });
  return res.render("home", {
    id: shortId,
  });
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({
    shortId,
  });
  if (!result) {
    return res.status(404).json({ message: "Short URL not found" });
  }
  res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

const handleGetRedirect = async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    {
      new: true,
    }
  );
  if (!entry) {
    return res.status(404).json({ message: "Short URL not found" });
  }
  res.redirect(entry.redirectURL);
};
module.exports = {
  handleGenerateNewShortUrl,
  handleGetAnalytics,
  handleGetRedirect,
};
