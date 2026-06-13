// ═══════════════════════════════════════════════════
//  services/amazonService.js
//  Real-time Amazon SP-API Integration
// ═══════════════════════════════════════════════════
const axios = require("axios");
const Product = require("../models/Product");
const User = require("../models/User");

// ── Step 1: Get LWA Access Token ──────────────────
async function getAmazonAccessToken(refreshToken) {
  const response = await axios.post(
    "https://api.amazon.com/auth/o2/token",
    new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: process.env.AMAZON_CLIENT_ID,
      client_secret: process.env.AMAZON_CLIENT_SECRET,
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );
  return response.data.access_token;
}

// ── Step 2: Fetch Orders from SP-API ──────────────
async function fetchAmazonOrders(accessToken, marketplaceId) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const response = await axios.get(
    "https://sellingpartnerapi-eu.amazon.com/orders/v0/orders",
    {
      headers: {
        "x-amz-access-token": accessToken,
        "x-amz-date": new Date().toISOString(),
      },
      params: {
        MarketplaceIds: marketplaceId,
        CreatedAfter: yesterday.toISOString(),
        OrderStatuses: "Shipped,Unshipped",
      },
    }
  );

  return response.data.payload?.Orders || [];
}

// ── Step 3: Fetch Inventory ────────────────────────
async function fetchAmazonInventory(accessToken, marketplaceId) {
  const response = await axios.get(
    "https://sellingpartnerapi-eu.amazon.com/fba/inventory/v1/summaries",
    {
      headers: { "x-amz-access-token": accessToken },
      params: {
        details: true,
        granularityType: "Marketplace",
        granularityId: marketplaceId,
        marketplaceIds: marketplaceId,
      },
    }
  );
  return response.data.payload?.inventorySummaries || [];
}

// ── Main Sync Function ─────────────────────────────
async function syncAmazonOrders(userId) {
  try {
    // Get users who have Amazon connected
    const query = userId
      ? { _id: userId, "stores.amazon.connected": true }
      : { "stores.amazon.connected": true };

    const users = await User.find(query);

    for (const user of users) {
      const { refreshToken, marketplaceId } = user.stores.amazon;
      if (!refreshToken) continue;

      // Get fresh access token
      const accessToken = await getAmazonAccessToken(refreshToken);

      // Fetch orders and inventory
      const [orders, inventory] = await Promise.all([
        fetchAmazonOrders(accessToken, marketplaceId),
        fetchAmazonInventory(accessToken, marketplaceId),
      ]);

      // Build inventory map: ASIN -> stock
      const inventoryMap = {};
      inventory.forEach((item) => {
        inventoryMap[item.asin] = item.inventoryDetails?.fulfillableQuantity || 0;
      });

      // Process each order
      const ordersByASIN = {};
      orders.forEach((order) => {
        // Group orders by ASIN to calculate daily sales
        // In real implementation, fetch order items per order
      });

      // Update products in MongoDB
      const products = await Product.find({
        userId: user._id,
        platform: "amazon",
        isActive: true,
      });

      for (const product of products) {
        if (product.asin && inventoryMap[product.asin] !== undefined) {
          product.stock = inventoryMap[product.asin];
        }
        product.lastSynced = new Date();
        await product.save();
      }

      // Update user's lastSynced
      user.lastSynced = new Date();
      await user.save();

      console.log(`✅ Amazon synced for user ${user.email}: ${products.length} products updated`);
    }

    return { success: true };
  } catch (err) {
    console.error("Amazon sync error:", err.response?.data || err.message);
    throw err;
  }
}

// ── Pricing Route Handler ──────────────────────────
async function routes(router) {
  const { protect } = require("../middleware/auth");

  // POST /api/amazon/connect
  router.post("/connect", protect, async (req, res) => {
    try {
      const { refreshToken, marketplaceId, sellerId } = req.body;
      await User.findByIdAndUpdate(req.user._id, {
        "stores.amazon": {
          connected: true,
          refreshToken,
          marketplaceId: marketplaceId || process.env.AMAZON_MARKETPLACE_ID,
          sellerId,
        },
      });
      // Trigger immediate sync
      await syncAmazonOrders(req.user._id);
      res.json({ success: true, message: "Amazon store connected and synced!" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST /api/amazon/sync  — Manual sync trigger
  router.post("/sync", protect, async (req, res) => {
    try {
      await syncAmazonOrders(req.user._id);
      res.json({ success: true, message: "Amazon data synced successfully!" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}

module.exports = { syncAmazonOrders, routes };