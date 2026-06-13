import React from "react";

export default function AlertsPage() {
  const alerts = [
    {
      type: "danger",
      msg: "Wireless Earbuds profit dropped -12%"
    },
    {
      type: "warning",
      msg: "Coffee Maker stock low (45 left)"
    },
    {
      type: "info",
      msg: "Ads spend increased by 18%"
    }
  ];

  return (
    <div>
      <h2>Smart Business Alerts</h2>

      {alerts.map((a, i) => (
        <div
          key={i}
          style={{
            padding: 10,
            margin: 10,
            borderRadius: 8,
            background:
              a.type === "danger"
                ? "#ff4d4f"
                : a.type === "warning"
                ? "#faad14"
                : "#1890ff",
            color: "white"
          }}
        >
          {a.msg}
        </div>
      ))}
    </div>
  );
}