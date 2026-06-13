// ═══════════════════════════════════════════════════
//  models/User.js
// ═══════════════════════════════════════════════════
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6 },
    plan: { type: String, enum: ["free", "pro", "enterprise"], default: "free" },
    stores: {
      amazon: {
        connected: { type: Boolean, default: false },
        refreshToken: String,
        marketplaceId: String,
        sellerId: String,
      },
      shopify: {
        connected: { type: Boolean, default: false },
        shopDomain: String,
        accessToken: String,
      },
    },
    alertSettings: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      marginWarningThreshold: { type: Number, default: 15 },
      stockAlertDays: { type: Number, default: 3 },
      acosWarningThreshold: { type: Number, default: 25 },
    },
    lastSynced: Date,
  },
  { timestamps: true }
);

// Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);


// ═══════════════════════════════════════════════════
//  models/Product.js  (save as separate file)
// ═══════════════════════════════════════════════════
/*
const productSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sku: { type: String, required: true },
  name: { type: String, required: true },
  platform: { type: String, enum: ["amazon", "shopify", "manual"], required: true },
  asin: String,          // Amazon ASIN
  shopifyProductId: String,

  // Costs (set manually or via CSV)
  cogs: { type: Number, required: true, default: 0 },  // Manufacturing cost
  shippingCost: { type: Number, default: 0 },
  packagingCost: { type: Number, default: 0 },
  otherCost: { type: Number, default: 0 },

  // Live data from APIs
  sellingPrice: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  dailySales: { type: Number, default: 0 },  // avg units/day
  adSpend: { type: Number, default: 0 },     // daily ad spend

  // Computed (updated on sync)
  netProfit: Number,
  marginPercent: Number,
  isProfit: Boolean,
  platformFee: Number,   // Amazon/Shopify commission

  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Auto-compute profit on save
productSchema.pre("save", function(next) {
  const tax = this.sellingPrice * 0.18;
  const platformFee = this.sellingPrice * 0.05;
  const totalCost = this.cogs + this.shippingCost + this.packagingCost + this.adSpend + tax + platformFee;
  this.netProfit = parseFloat((this.sellingPrice - totalCost).toFixed(2));
  this.marginPercent = parseFloat(((this.netProfit / this.sellingPrice) * 100).toFixed(2));
  this.isProfit = this.netProfit > 0;
  this.platformFee = platformFee;
  next();
});

module.exports = mongoose.model("Product", productSchema);
*/