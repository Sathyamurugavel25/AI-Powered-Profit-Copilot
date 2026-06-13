import React from "react";
import {
  AlertTriangle,
  TrendingDown,
  Package,
  DollarSign,
  Bell,
  TrendingUp,
} from "lucide-react";

const alerts = [
  {
    level: "danger",
    icon: <TrendingDown size={20} />,
    title: "Profit Margin Critical",
    desc: "Wireless Earbuds margin dropped below 10%. Immediate review required.",
  },
  {
    level: "warning",
    icon: <Package size={20} />,
    title: "Low Inventory",
    desc: "Coffee Maker stock is below 50 units. Reorder recommended.",
  },
  {
    level: "danger",
    icon: <DollarSign size={20} />,
    title: "High Ad Spend",
    desc: "Ad spend increased 22% this week while revenue grew only 4%.",
  },
  {
    level: "success",
    icon: <TrendingUp size={20} />,
    title: "Top Performing Store",
    desc: "Store 20 generated highest profit this month.",
  },
];

export default function SmartAlertsPage() {
  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              color: "#fff",
              fontSize: "28px",
            }}
          >
            Smart Alerts
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "6px",
            }}
          >
            AI-powered business monitoring & risk detection
          </p>
        </div>

        <div
          style={{
            background: "#111827",
            padding: "14px 18px",
            borderRadius: "14px",
            border: "1px solid #1f2937",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#f59e0b",
            fontWeight: "600",
          }}
        >
          <Bell size={18} />
          {alerts.length} Active Alerts
        </div>
      </div>

      {/* SUMMARY */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "18px",
          marginBottom: "30px",
        }}
      >
        <div className="dashboard-card">
          <h4 style={{ color: "#94a3b8" }}>Critical Alerts</h4>
          <h2 style={{ color: "#ef4444" }}>2</h2>
        </div>

        <div className="dashboard-card">
          <h4 style={{ color: "#94a3b8" }}>Warnings</h4>
          <h2 style={{ color: "#f59e0b" }}>1</h2>
        </div>

        <div className="dashboard-card">
          <h4 style={{ color: "#94a3b8" }}>Healthy Signals</h4>
          <h2 style={{ color: "#10b981" }}>1</h2>
        </div>
      </div>

      {/* ALERTS LIST */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        {alerts.map((alert, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              border:
                alert.level === "danger"
                  ? "1px solid rgba(239,68,68,0.3)"
                  : alert.level === "warning"
                  ? "1px solid rgba(245,158,11,0.3)"
                  : "1px solid rgba(16,185,129,0.3)",
              borderRadius: "18px",
              padding: "20px",
              display: "flex",
              gap: "15px",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background:
                  alert.level === "danger"
                    ? "rgba(239,68,68,0.15)"
                    : alert.level === "warning"
                    ? "rgba(245,158,11,0.15)"
                    : "rgba(16,185,129,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color:
                  alert.level === "danger"
                    ? "#ef4444"
                    : alert.level === "warning"
                    ? "#f59e0b"
                    : "#10b981",
              }}
            >
              {alert.icon}
            </div>

            <div style={{ flex: 1 }}>
              <h3
                style={{
                  margin: 0,
                  color: "#fff",
                  fontSize: "16px",
                }}
              >
                {alert.title}
              </h3>

              <p
                style={{
                  marginTop: "8px",
                  color: "#94a3b8",
                  lineHeight: "1.6",
                }}
              >
                {alert.desc}
              </p>
            </div>

            {alert.level === "danger" && (
              <AlertTriangle color="#ef4444" size={20} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}