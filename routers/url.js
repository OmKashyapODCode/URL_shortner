const express = require("express");
const { nanoid } = require("nanoid");
const URL = require("../models/url");

const router = express.Router();

// POST /url → create short URL
router.post("/", async (req, res) => {
  const { redirectURL } = req.body;
  if (!redirectURL) return res.status(400).json({ error: "redirectURL is required" });

  const shortId = nanoid(8);

  await URL.create({
    shortId,
    redirectURL,
    visitHistory: []
  });

  return res.render("home", { id: shortId });
});

module.exports = router;
