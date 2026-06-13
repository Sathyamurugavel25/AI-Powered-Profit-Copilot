const router = require('express').Router();
const Product = require('../models/Product');

// 1. GET ALL PRODUCTS
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. MOCK SYNC ROUTE
router.post('/sync-mock', async (req, res) => {
  try {
    const mockData = [
      { name: "iPhone 15 Pro", category: "Electronics", costPrice: 800, sellingPrice: 999, stock: 15, status: "active" },
      { name: "Nike Air Max", category: "Apparel", costPrice: 60, sellingPrice: 120, stock: 50, status: "active" },
      { name: "Sony WH-1000XM5", category: "Electronics", costPrice: 200, sellingPrice: 350, stock: 25, status: "active" },
      { name: "Gaming Chair GT", category: "Furniture", costPrice: 150, sellingPrice: 299, stock: 10, status: "active" }
    ];

    for (let item of mockData) {
      await Product.findOneAndUpdate(
        { name: item.name }, 
        item, 
        { upsert: true, new: true }
      );
    }
    res.status(200).json({ message: "Mock Sync Successful!", count: mockData.length });
  } catch (err) {
    res.status(500).json({ message: "Sync Error", error: err.message });
  }
});

module.exports = router;