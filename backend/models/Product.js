const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const mongoose = require('mongoose');

// 1. GET ALL PRODUCTS
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. MOCK SYNC (Matching your Advanced Schema)
router.post('/sync-mock', async (req, res) => {
  try {
    // Unga schema-la userId 'required', so oru dummy ID create panrom
    const dummyUserId = new mongoose.Types.ObjectId(); 

    const mockData = [
      { 
        userId: dummyUserId,
        sku: "IPH15-PRO-BLK",
        name: "iPhone 15 Pro", 
        platform: "amazon", // required field
        cogs: 80000, 
        sellingPrice: 120000, 
        stock: 15,
        shippingCost: 500,
        packagingCost: 200,
        adSpend: 2000
      },
      { 
        userId: dummyUserId,
        sku: "NIKE-AIR-MAX-01",
        name: "Nike Air Max", 
        platform: "shopify", // required field
        cogs: 5000, 
        sellingPrice: 12000, 
        stock: 50,
        shippingCost: 150,
        packagingCost: 100,
        adSpend: 500
      }
    ];

    for (let item of mockData) {
      // Upsert based on SKU (since SKU is unique in your schema)
      await Product.findOneAndUpdate(
        { sku: item.sku }, 
        item, 
        { upsert: true, new: true }
      );
    }

    res.status(200).json({ message: "Advanced Mock Sync Successful!" });
  } catch (err) {
    console.error("Sync Error:", err);
    res.status(500).json({ message: "Sync Error", error: err.message });
  }
});

module.exports = router;