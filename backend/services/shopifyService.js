// ═══════════════════════════════════════════════════
//  services/shopifyService.js
//  Real-time Shopify API Integration
// ═══════════════════════════════════════════════════
const axios = require("axios");
const Product = require("../models/Product");
const User = require("../models/User");

// ── Shopify API Client ─────────────────────────────
function shopifyClient(shopDomain, accessToken) {
  return axios.create({
    baseURL: `https://${shopDomain}/admin/api/2024-01`,
    headers: {
      "X-Shopify-Access-Token": accessToken,
      "Content-Type": "application/json",
    },
  });
}

// ── Fetch Shopify Products ─────────────────────────
async function fetchShopifyProducts(client) {
  const response = await client.get("/products.json", {
    params: { limit: 250, status: "active" },
  });
  return response.data.products || [];
}

// ── Fetch Shopify Orders (last 30 days) ────────────
async function fetchShopifyOrders(client) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const response = await client.get("/orders.json", {
    params: {
      limit: 250,
      status: "any",
      created_at_min: thirtyDaysAgo.toISOString(),
      financial_status: "paid",
    },
  });
  return response.data.orders || [];
}

// ── Fetch Inventory Levels ─────────────────────────
async function fetchShopifyInventory(client) {
  const response = await client.get("/inventory_levels.json", {
    params: { limit: 250 },
  });
  return response.data.inventory_levels || [];
}

// ── Main Sync Function ─────────────────────────────
async function syncShopifyOrders(userId) {
  try {
    const query = userId
      ? { _id: userId, "stores.shopify.connected": true }
      : { "stores.shopify.connected": true };

    const users = await User.find(query);

    for (const user of users) {
      const { shopDomain, accessToken } = user.stores.shopify;
      if (!shopDomain || !accessToken) continue;

      const client = shopifyClient(shopDomain, accessToken);

      // Fetch all data in parallel
      const [shopifyProducts, orders] = await Promise.all([
        fetchShopifyProducts(client),
        fetchShopifyOrders(client),
      ]);

      // Calculate revenue + units per product from orders
      const productStats = {};
      orders.forEach((order) => {
        order.line_items?.forEach((item) => {
          const id = item.product_id;
          if (!productStats[id]) {
            productStats[id] = { revenue: 0, units: 0 };
          }
          productStats[id].revenue += parseFloat(item.price) * item.quantity;
          productStats[id].units += item.quantity;
        });
      });

      // Upsert each Shopify product into MongoDB
      for (const sp of shopifyProducts) {
        const stats = productStats[sp.id] || { revenue: 0, units: 0 };
        const variant = sp.variants?.[0] || {};
        const price = parseFloat(variant.price || 0);

        await Product.findOneAndUpdate(
          { userId: user._id, shopifyProductId: String(sp.id) },
          {
            $set: {
              userId: user._id,
              platform: "shopify",
              name: sp.title,
              sku: variant.sku || `SHOP-${sp.id}`,
              shopifyProductId: String(sp.id),
              sellingPrice: price,
              stock: variant.inventory_quantity || 0,
              revenue30Days: Math.round(stats.revenue),
              totalOrders: stats.units,
              dailySales: Math.round(stats.units / 30),
              lastSynced: new Date(),
            },
          },
          { upsert: true, new: true }
        );
      }

      user.lastSynced = new Date();
      await user.save();

      console.log(`✅ Shopify synced for ${user.email}: ${shopifyProducts.length} products`);
    }

    return { success: true };
  } catch (err) {
    console.error("Shopify sync error:", err.response?.data || err.message);
    throw err;
  }
}

module.exports = { syncShopifyOrders };