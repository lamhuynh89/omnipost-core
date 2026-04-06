require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// ----------------------------------------------------
// MOCK DATABASE (In production: SQLite/Postgres)
// ----------------------------------------------------
const db = {
  users: {
    "user_1": {
      tokens: {
        twitter: { bearer: process.env.TWITTER_BEARER || "" },
        linkedin: { token: process.env.LINKEDIN_TOKEN || "" },
        reddit: { token: process.env.REDDIT_TOKEN || "" }
      }
    }
  }
};

// ----------------------------------------------------
// CORE PUBLISH ENGINE
// ----------------------------------------------------
const publishToTwitter = async (text, token) => {
  console.log(`[Twitter] Publishing: "${text.substring(0, 30)}..."`);
  // Thực tế sẽ gọi axios.post("https://api.twitter.com/2/tweets", ...)
  return { status: "success", platform: "twitter", id: "tw_" + Date.now() };
};

const publishToLinkedIn = async (text, token) => {
  console.log(`[LinkedIn] Publishing: "${text.substring(0, 30)}..."`);
  // Thực tế gọi API LinkedIn
  return { status: "success", platform: "linkedin", id: "li_" + Date.now() };
};

// ----------------------------------------------------
// THE "ONE API TO RULE THEM ALL" (Like Ayrshare)
// ----------------------------------------------------
app.post("/api/v1/post", async (req, res) => {
  const { apiKey, platforms, post } = req.body;
  
  if (apiKey !== "test_api_key_123") {
    return res.status(401).json({ error: "Invalid API Key" });
  }

  const userTokens = db.users["user_1"].tokens;
  const results = [];
  const errors = [];

  for (let platform of platforms) {
    try {
      if (platform === "twitter") {
        const resTw = await publishToTwitter(post, userTokens.twitter.bearer);
        results.push(resTw);
      } else if (platform === "linkedin") {
        const resLi = await publishToLinkedIn(post, userTokens.linkedin.token);
        results.push(resLi);
      } else {
        errors.push({ platform, error: "Platform not supported yet" });
      }
    } catch (err) {
      errors.push({ platform, error: err.message });
    }
  }

  res.json({
    message: "Post processed",
    success: results,
    failed: errors
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 OmniPost Core is running on http://localhost:${PORT}`);
  console.log(`Endpoints ready: POST /api/v1/post`);
});
