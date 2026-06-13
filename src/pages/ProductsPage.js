import React, { useEffect, useState } from "react";
import { dashboardAPI } from "../services/api";
import {
  Store,
  TrendingUp,
  DollarSign,
  Award
} from "lucide-react";

export default function ProductsPage() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    dashboardAPI.getOverview().then((res) => {
      setStores(res.data.data?.chartData || []);
    });
  }, []);

  const totalRevenue = stores.reduce(
    (sum, s) => sum + Number(s.revenue || 0),
    0
  );

  const totalProfit = stores.reduce(
    (sum, s) => sum + Number(s.profit || 0),
    0
  );

  const topStore =
    stores.length > 0
      ? [...stores].sort((a, b) => b.revenue - a.revenue)[0]
      : null;

  return (
    <div>

      {/* HEADER */}
      <div style={{ marginBottom: "24px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            color: "white"
          }}
        >
          Product Analytics
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "6px"
          }}
        >
          Store Performance & Revenue Intelligence
        </p>
      </div>

      {/* KPI CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(180px,1fr))",
          gap: "16px",
          marginBottom: "24px"
        }}
      >
        <Card
          icon={<Store size={18} />}
          title="Stores"
          value={stores.length}
          color="#2979ff"
        />

        <Card
          icon={<TrendingUp size={18} />}
          title="Revenue"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          color="#f59e0b"
        />

        <Card
          icon={<DollarSign size={18} />}
          title="Profit"
          value={`₹${totalProfit.toLocaleString("en-IN")}`}
          color="#00e5c3"
        />

        <Card
          icon={<Award size={18} />}
          title="Top Store"
          value={topStore?.name || "-"}
          color="#8b5cf6"
        />
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "#111827",
          borderRadius: "18px",
          border: "1px solid #1f2937",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            padding: "18px",
            borderBottom: "1px solid #1f2937",
            fontWeight: "600",
            fontSize: "16px"
          }}
        >
          Store Performance Ranking
        </div>

        <div
          style={{
            maxHeight: "520px",
            overflowY: "auto"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#0f172a"
                }}
              >
                <th className="table-head">Store</th>
                <th className="table-head">Revenue</th>
                <th className="table-head">Profit</th>
                <th className="table-head">Status</th>
              </tr>
            </thead>

            <tbody>
              {stores.map((store, index) => (
                <tr
                  key={index}
                  style={{
                    borderTop:
                      "1px solid #1f2937"
                  }}
                >
                  <td className="table-cell">
                    {store.name}
                  </td>

                  <td
                    className="table-cell"
                    style={{
                      color: "#2979ff",
                      fontWeight: "600"
                    }}
                  >
                    ₹
                    {Number(
                      store.revenue
                    ).toLocaleString("en-IN")}
                  </td>

                  <td
                    className="table-cell"
                    style={{
                      color: "#00e5c3",
                      fontWeight: "600"
                    }}
                  >
                    ₹
                    {Number(
                      store.profit
                    ).toLocaleString("en-IN")}
                  </td>

                  <td className="table-cell">
                    {store.profit > 5000000 ? (
                      <span
                        style={{
                          background:
                            "rgba(34,197,94,0.15)",
                          color: "#22c55e",
                          padding:
                            "6px 12px",
                          borderRadius:
                            "999px",
                          fontSize:
                            "12px"
                        }}
                      >
                        Excellent
                      </span>
                    ) : (
                      <span
                        style={{
                          background:
                            "rgba(245,158,11,0.15)",
                          color: "#f59e0b",
                          padding:
                            "6px 12px",
                          borderRadius:
                            "999px",
                          fontSize:
                            "12px"
                        }}
                      >
                        Average
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

/* KPI CARD */
function Card({
  icon,
  title,
  value,
  color
}) {
  return (
    <div
      style={{
        background: "#111827",
        border:
          "1px solid #1f2937",
        borderRadius: "18px",
        padding: "16px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center"
        }}
      >
        <span
          style={{
            color: "#94a3b8",
            fontSize: "12px",
            textTransform:
              "uppercase"
          }}
        >
          {title}
        </span>

        <div style={{ color }}>
          {icon}
        </div>
      </div>

      <h3
        style={{
          marginTop: "12px",
          marginBottom: 0,
          color,
          fontSize: "20px"
        }}
      >
        {value}
      </h3>
    </div>
  );
}