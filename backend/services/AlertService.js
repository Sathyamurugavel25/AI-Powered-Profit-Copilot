// ═══════════════════════════════════════════════════
//  services/alertService.js
// ═══════════════════════════════════════════════════
const Product = require("../models/Product");
const Alert = require("../models/Alert");
const User = require("../models/User");

async function checkAlerts() {
  const newAlerts = [];
  const users = await User.find({});

  for (const user of users) {
    const settings = user.alertSettings;
    const products = await Product.find({ userId: user._id, isActive: true });

    for (const p of products) {
      // ── Negative Margin Alert ──────────────────────
      if (p.marginPercent < 0) {
        const exists = await Alert.findOne({
          userId: user._id,
          productId: p._id,
          type: "critical",
          isResolved: false,
          createdAt: { $gte: new Date(Date.now() - 3 * 60 * 60 * 1000) }, // last 3 hrs
        });

        if (!exists) {
          const alert = await Alert.create({
            userId: user._id,
            type: "critical",
            title: `Margin Negative — ${p.name}`,
            body: `Current margin is ${p.marginPercent}%. Immediate price or ad adjustment needed.`,
            productId: p._id,
            productName: p.name,
            platform: p.platform,
            data: { margin: p.marginPercent, price: p.sellingPrice },
          });
          newAlerts.push(alert);
        }
      }

      // ── Low Stock Alert ────────────────────────────
      const daysLeft = p.dailySales > 0 ? Math.floor(p.stock / p.dailySales) : 999;
      if (daysLeft <= (settings?.stockAlertDays || 3)) {
        const exists = await Alert.findOne({
          userId: user._id,
          productId: p._id,
          type: "inventory",
          isResolved: false,
          createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        });

        if (!exists) {
          const alert = await Alert.create({
            userId: user._id,
            type: "inventory",
            title: `Restock Needed — ${p.name}`,
            body: `Only ${daysLeft} days of stock left at current sales rate.`,
            productId: p._id,
            productName: p.name,
            platform: p.platform,
            data: { stock: p.stock, dailySales: p.dailySales, daysLeft },
          });
          newAlerts.push(alert);
        }
      }
    }
  }

  return newAlerts;
}

module.exports = { checkAlerts };


// ═══════════════════════════════════════════════════
//  routes/upload.js  — CSV COGS Upload
// ═══════════════════════════════════════════════════
/*
const express = require("express");
const router = express.Router();
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const Product = require("../models/Product");
const { protect } = require("../middleware/auth");

const upload = multer({ dest: "uploads/" });

// POST /api/upload/cogs  — Upload COGS CSV
router.post("/cogs", protect, upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded." });

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (row) => {
      // Expected CSV columns: sku, cogs, shipping_cost, packaging_cost
      results.push(row);
    })
    .on("end", async () => {
      fs.unlinkSync(req.file.path); // Clean up
      let updated = 0;

      for (const row of results) {
        const updated_prod = await Product.findOneAndUpdate(
          { userId: req.user._id, sku: row.sku },
          {
            cogs: parseFloat(row.cogs) || 0,
            shippingCost: parseFloat(row.shipping_cost) || 0,
            packagingCost: parseFloat(row.packaging_cost) || 0,
          },
          { new: true }
        );
        if (updated_prod) {
          await updated_prod.save(); // triggers profit recalc
          updated++;
        }
      }

      res.json({
        success: true,
        message: `${updated} products updated from CSV.`,
        total: results.length,
      });
    });
});

module.exports = router;
*/