const express = require("express");
const router = express.Router();
const Alert = require("../models/Alert"); // Model-ah mattum import panrom
const protect = require("../middleware/auth");

// Ellaa routes-kum security guard (protect) apply panrom
router.use(protect);

// 1. GET /api/alerts — User-oda ellaa alerts-aiyum edukka
router.get("/", async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    // Puthiya alerts mela vara maari sort panrom
    const alerts = await Alert.find({ userId }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. PATCH /api/alerts/:id — Oru alert-ah "Read" nu mark panna
router.patch("/:id/read", async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id || req.user._id },
      { isRead: true },
      { new: true }
    );
    if (!alert) return res.status(404).json({ msg: "Alert not found" });
    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;