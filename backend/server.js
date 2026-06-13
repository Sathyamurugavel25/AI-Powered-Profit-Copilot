const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// DB FILE
// ===============================
const DB_FILE = "./database.json";

// ===============================
// SAVE DATA
// ===============================
const saveToDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// ===============================
// GET DATA (SAFE FIX ADDED)
// ===============================
const getFromDB = () => {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
    }
    return null;
  } catch (err) {
    console.log("DB READ ERROR:", err);
    return null;
  }
};

// ===============================
// MULTER UPLOAD
// ===============================
const upload = multer({ dest: "uploads/" });

/* =========================================================
   AI COPILOT API (FIXED + SAFE)
========================================================= */
app.post("/api/ai/copilot", (req, res) => {
  const { question } = req.body;

  const data = getFromDB();

  if (!data) {
    return res.json({
      reply: "No dataset found. Please upload CSV first."
    });
  }

  const revenue = parseFloat(data.revenue?.replace(/[^0-9]/g, "")) || 0;
  const profit = parseFloat(data.profit?.replace(/[^0-9]/g, "")) || 0;
  const margin = parseFloat(data.margin) || 0;

  let reply = "";

  // SIMPLE INTELLIGENCE LAYER
  if (question.toLowerCase().includes("profit")) {
    reply = `
Profit analysis:
- Current profit: ${data.profit}
- Margin: ${data.margin}

Suggestions:
• Reduce ad spend by 10–15%
• Focus top 20% stores generating 80% revenue
• Remove low-margin stores/products
`;
  }

  else if (question.toLowerCase().includes("improve") || question.toLowerCase().includes("increase")) {
    reply = `
Growth suggestions:
• Optimize pricing using AI price engine
• Reduce shipping + ad cost leakage
• Push high-performing stores only
• Bundle low-performing products
`;
  }

  else {
    reply = `
I analyzed your business:

Revenue: ${data.revenue}
Profit: ${data.profit}
Margin: ${data.margin}

Ask me:
- "How to increase profit?"
- "Why margin is low?"
- "Best performing store?"
`;
  }

  res.json({ reply });
});

/* =========================================================
   CSV UPLOAD API
========================================================= */
app.post("/api/upload/cogs", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded",
    });
  }

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", () => {
      let totalRev = 0;
      let storeMap = {};
      let productSet = new Set();

      results.forEach((row) => {
        const sales = parseFloat(row.Weekly_Sales) || 0;
        const store = row.Store || "Unknown";

        totalRev += sales;

        storeMap[store] = (storeMap[store] || 0) + sales;
        productSet.add(store);
      });

      const chartArr = Object.entries(storeMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([store, revenue]) => ({
          name: `Store ${store}`,
          revenue,
          profit: revenue * 0.15,
        }));

      const platformSplit = Object.entries(storeMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([store, revenue]) => ({
          name: `Store ${store}`,
          value: revenue,
        }));

      const storeAnalytics = Object.entries(storeMap).map(
        ([store, revenue]) => ({
          store: `Store ${store}`,
          revenue,
          avgSales: revenue / results.length || 0,
          status:
            revenue > 200000000
              ? "Top Store"
              : revenue > 100000000
              ? "Good"
              : "Average",
        })
      );

      const metrics = {
        revenue: totalRev,
        profit: totalRev * 0.15,
        margin: "15.0%",
        orders: results.length,
        activeProducts: productSet.size,
        adSpend: totalRev * 0.12,
        chartData: chartArr,
        storeAnalytics,
        platformSplit,
      };

      saveToDB({
        revenue: metrics.revenue,
        profit: metrics.profit,
        margin: metrics.margin,
        orders: metrics.orders,
        activeProducts: metrics.activeProducts,
        adSpend: metrics.adSpend,
        chartData: metrics.chartData,
        platformSplit: metrics.platformSplit,
        storeAnalytics: metrics.storeAnalytics,
        rawData: results,
      });

      fs.unlinkSync(req.file.path);

      res.json({
        success: true,
        metrics,
      });
    })
    .on("error", (err) => {
      console.error("CSV ERROR:", err);

      res.status(500).json({
        success: false,
        error: err.message,
      });
    });
});

/* =========================================================
   DASHBOARD APIs
========================================================= */
app.get("/api/dataset", (req, res) => {
  const data = getFromDB();

  res.json({
    success: true,
    dataset: data?.rawData || [],
  });
});

app.get("/api/dashboard/overview", (req, res) => {
  const data = getFromDB();

  res.json({
    success: true,
    data: data || {},
  });
});

/* =========================================================
   START SERVER
========================================================= */
app.listen(5000, () => {
  console.log("🚀 Backend Server running on Port 5000");
});