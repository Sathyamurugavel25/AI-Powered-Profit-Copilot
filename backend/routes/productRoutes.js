const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Path correct-ah irukka nu paarunga

// --- 1. GET ALL PRODUCTS ---
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Data fetch error", error: err.message });
  }
});

// --- 2. REAL MOCK SYNC LOGIC ---
router.post('/sync-mock', async (req, res) => {
  try {
    const mockData = [
      { name: "iPhone 15 Pro", category: "Electronics", costPrice: 80000, sellingPrice: 120000, stock: 15, status: "active" },
      { name: "Nike Air Max", category: "Apparel", costPrice: 5000, sellingPrice: 12000, stock: 50, status: "active" },
      { name: "MacBook Air M3", category: "Electronics", costPrice: 90000, sellingPrice: 115000, stock: 8, status: "active" }
    ];

    // Ondhondha check panni update pannum (Already irundha update pannum, illana pudhusa create pannum)
    for (let item of mockData) {
      await Product.findOneAndUpdate(
        { name: item.name }, 
        item, 
        { upsert: true, new: true }
      );
    }
    res.status(200).json({ message: "Mock Sync Successful!" });
  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({ message: "Sync Error", error: err.message });
  }
});

module.exports = router;