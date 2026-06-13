const express = require('express');
const router = express.Router();
// Services folder-la irukura unga file-ah inga link panrom
const amazonService = require('../services/amazonService'); 
const protect = require('../middleware/auth');

router.use(protect);

router.get('/sync', async (req, res) => {
    try {
        // AmazonService-la irukura function-ah inga koopduvom
        // eg: await amazonService.getOrders(req.user.id);
        res.json({ msg: "Amazon service linked successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;