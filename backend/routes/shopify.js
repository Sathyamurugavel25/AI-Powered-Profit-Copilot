const express = require('express');
const router = express.Router();
const shopifyService = require('../services/shopifyService'); // Service link panrom
const protect = require('../middleware/auth');

router.use(protect);

router.get('/sync', async (req, res) => {
    try {
        // Shopify sync logic inga varum
        res.json({ msg: "Shopify service linked successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;