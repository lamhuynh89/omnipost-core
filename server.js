require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Phục vụ frontend tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// ----------------------------------------------------
// THE "ONE API TO RULE THEM ALL" (Mock Logic for Local)
// ----------------------------------------------------
app.post("/api/v1/post", async (req, res) => {
  const { apiKey, platforms, post } = req.body;
  
  if (apiKey !== "test_api_key_123") {
    return res.status(401).json({ error: "Invalid API Key" });
  }

  const results = [];
  
  // Giả lập delay mạng
  await new Promise(resolve => setTimeout(resolve, 1000));

  for (let platform of platforms) {
    console.log(`[${platform.toUpperCase()}] Received payload: "${post.substring(0, 50)}..."`);
    results.push({ status: "success", platform, mock_id: `${platform}_${Date.now()}` });
  }

  res.json({
    message: "Post processed successfully (Local Mode)",
    success: results
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`🚀 OmniPost Core is LIVE!`);
  console.log(`=================================`);
  console.log(`👉 Open Dashboard: http://localhost:${PORT}`);
});
