import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Legend,
  Tooltip
} from "chart.js";

import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Legend,
  Tooltip
);

const PRODUCTS = [
  { label: "Wireless Earbuds Pro", cogs: 649, ship: 60, pack: 30 },
  { label: "Yoga Mat Premium", cogs: 320, ship: 45, pack: 20 },
  { label: "Coffee Maker Deluxe", cogs: 1400, ship: 120, pack: 50 },
  { label: "Laptop Stand Aluminium", cogs: 680, ship: 70, pack: 35 }
];

function calcProfit(price, cogs, ads, ship, pack) {
  const gst = price * 0.18;
  const platformFee = price * 0.05;

  const totalCost = cogs + ads + ship + pack + gst + platformFee;
  const profit = price - totalCost;
  const margin = (profit / price) * 100;

  return {
    cost: Math.round(totalCost),
    profit: Math.round(profit),
    margin: Number(margin.toFixed(1)),
    gst: Math.round(gst),
    platformFee: Math.round(platformFee)
  };
}

export default function PricingPage() {
  const [prodIdx, setProdIdx] = useState(0);
  const [price, setPrice] = useState(1299);
  const [ads, setAds] = useState(80);
  const [ship, setShip] = useState(60);
  const [pack, setPack] = useState(25);

  const product = PRODUCTS[prodIdx];
  const result = calcProfit(price, product.cogs, ads, ship, pack);

  const suggestedPrice = Math.round(
    (product.cogs + ads + ship + pack) * 1.5
  );

  const curveData = {
    labels: ["Low", "Medium", "Good", "Best"],
    datasets: [
      {
        label: "Margin %",
        data: [5, 12, 18, result.margin],
        borderColor: "#00e5c3",
        backgroundColor: "rgba(0,229,195,0.15)",
        fill: true,
        tension: 0.4
      }
    ]
  };

  const costData = {
    labels: [
      "COGS",
      "GST",
      "Ads",
      "Shipping",
      "Packaging",
      "Profit"
    ],
    datasets: [
      {
        data: [
          product.cogs,
          result.gst,
          ads,
          ship,
          pack,
          Math.max(result.profit, 0)
        ],
        backgroundColor: [
          "#ff4d6d",
          "#f59e0b",
          "#2979ff",
          "#00e5c3",
          "#8b5cf6",
          "#22c55e"
        ]
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#94a3b8"
        }
      }
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "380px 1fr",
        gap: "24px"
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          background: "#111827",
          borderRadius: "20px",
          padding: "24px",
          height: "fit-content"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Pricing Engine
        </h2>

        <select
          value={prodIdx}
          onChange={(e) => setProdIdx(+e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            background: "#1e293b",
            color: "white",
            border: "none",
            borderRadius: "10px",
            marginBottom: "20px"
          }}
        >
          {PRODUCTS.map((p, i) => (
            <option key={i} value={i}>
              {p.label}
            </option>
          ))}
        </select>

        <Slider
          label="Price"
          value={price}
          onChange={setPrice}
        />

        <Slider
          label="Ads"
          value={ads}
          onChange={setAds}
        />

        <Slider
          label="Shipping"
          value={ship}
          onChange={setShip}
        />

        <Slider
          label="Packaging"
          value={pack}
          onChange={setPack}
        />

        <div
          style={{
            background: "#0f172a",
            padding: "16px",
            borderRadius: "14px",
            marginTop: "20px"
          }}
        >
          <p>Total Cost : ₹{result.cost}</p>
          <p>Profit : ₹{result.profit}</p>
          <p>Margin : {result.margin}%</p>
        </div>

        <div
          style={{
            marginTop: "20px",
            padding: "16px",
            background: "#052e2b",
            borderRadius: "14px"
          }}
        >
          <strong>
            AI Suggested Price
          </strong>

          <h2 style={{ color: "#00e5c3" }}>
            ₹{suggestedPrice}
          </h2>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          display: "grid",
          gap: "20px"
        }}
      >
        {/* Line Chart */}
        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "20px"
          }}
        >
          <h3>Profit Margin Trend</h3>

          <div
            style={{
              height: "260px"
            }}
          >
            <Line
              data={curveData}
              options={chartOptions}
            />
          </div>
        </div>

        {/* Doughnut */}
        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "20px"
          }}
        >
          <h3>Cost Breakdown</h3>

          <div
            style={{
              height: "260px",
              width: "260px",
              margin: "auto"
            }}
          >
            <Doughnut
              data={costData}
              options={chartOptions}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  onChange
}) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label
        style={{
          display: "block",
          marginBottom: "8px"
        }}
      >
        {label}: ₹{value}
      </label>

      <input
        type="range"
        min="0"
        max="3000"
        value={value}
        onChange={(e) =>
          onChange(+e.target.value)
        }
        style={{ width: "100%" }}
      />
    </div>
  );
}