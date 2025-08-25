const express = require('express');
const { connectDB } = require("./connect");
const path = require('path');

// Routers
const urlRouter = require("./routers/url");
const analyticsRouter = require("./routers/analytics");
const redirectRouter = require("./routers/redirect");
const staticRouter = require("./routers/staticRouter");

// Create express app instance
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/url", urlRouter);           // for creating short URLs
app.use("/analytics", analyticsRouter); // for analytics
app.use("/", redirectRouter);          // for redirection
app.use("/", staticRouter);            // for home page

// Connect to DB
connectDB("mongodb://127.0.0.1:27017/url-shortner");

// Set view engine
app.set('view engine', 'ejs');
app.set("views", path.resolve("./views"));

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
