const express = require("express");
const router = express.Router();
const axios = require("axios");
const fs = require("fs");

// ===============================
// LOAD DASHBOARD DATA (your DB)
// ===============================
function getDashboardData() {
  const DB_FILE = "./database.json";
  if (!fs.existsSync(DB_FILE)) return null;
  return JSON.parse(fs.readFileSync(DB_FILE));
}

// ===============================
// AI COPILOT ROUTE
// ===============================
router.post("/copilot", async (req, res) => {
  try {
    const { message } = req.body;

    const data = getDashboardData();

    const systemPrompt = `
You are Profit Copilot AI inside a business analytics dashboard.

You MUST:
- analyze revenue, profit, margin, stores, products
- give SHORT, ACTIONABLE insights
- suggest improvements
- detect problems (low margin, high ad spend, low revenue stores)

CURRENT BUSINESS DATA:
${JSON.stringify(data, null, 2)}

RULES:
- respond in bullet points
- be practical (no long essays)
- give business suggestions, not theory
`;

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({
      reply: response.data.choices[0].message.content,
      contextUsed: true
    });

  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "AI Copilot failed" });
  }
});

module.exports = router;