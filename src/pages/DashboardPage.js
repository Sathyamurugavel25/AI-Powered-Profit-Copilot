import React, { useEffect, useState } from "react";
import { dashboardAPI } from "../services/api";

import {
  TrendingUp,
  Activity,
  PieChart,
  ShoppingCart,
  Box,
  Zap
} from "lucide-react";

import {
  BarChart,
  Bar,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const COLORS = [
  "#00E5C3",
  "#2979FF",
  "#FF9800",
  "#FF4D6D",
  "#9C27B0",
  "#4CAF50",
  "#03A9F4",
  "#FFC107"
];

const DashboardPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    dashboardAPI
      .getOverview()
      .then((res) => {
        setData(res.data.data);
      })
      .catch((err) => {
        console.log("Dashboard Error:", err);
      });
  }, []);

  const trendData =
    data?.chartData?.map((item) => ({
      name: item.name,
      revenue: item.revenue,
      profit: item.profit
    })) || [];

  const pieData =
    data?.chartData?.map((item) => ({
      name: item.name,
      value: item.revenue
    })) || [];

  const StatCard = ({ title, value, icon, color }) => (
    <div className="dashboard-card">
      <div className="card-top">
        <span>{title}</span>
        <div style={{ color }}>{icon}</div>
      </div>

      <h2 style={{ color }}>{value}</h2>
    </div>
  );

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Overview Dashboard</h1>
          <p>Profit Copilot • Live Dataset Analytics</p>
        </div>

        <div className="live-status">
          <div className="live-dot"></div>
          LIVE
        </div>
      </div>

      {/* KPI Cards */}
      <div className="cards-grid">

        <StatCard
          title="Revenue"
          value={data?.revenue || "₹0"}
          icon={<TrendingUp size={24} />}
          color="#2979FF"
        />

        <StatCard
          title="Profit"
          value={data?.profit || "₹0"}
          icon={<Activity size={24} />}
          color="#00E676"
        />

        <StatCard
          title="Margin"
          value={data?.margin || "0%"}
          icon={<PieChart size={24} />}
          color="#FFC107"
        />

        <StatCard
          title="Orders"
          value={data?.orders || "0"}
          icon={<ShoppingCart size={24} />}
          color="#FF4D6D"
        />

        <StatCard
          title="Stores"
          value={data?.activeProducts || "0"}
          icon={<Box size={24} />}
          color="#AB47BC"
        />

        <StatCard
          title="Ad Spend"
          value={data?.adSpend || "₹0"}
          icon={<Zap size={24} />}
          color="#03A9F4"
        />

      </div>

      {/* Charts */}
      <div className="charts-grid">

        <div className="chart-card">

          <h2>Revenue vs Profit</h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={trendData}>
              <XAxis
                dataKey="name"
                angle={-30}
                textAnchor="end"
                height={80}
              />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="revenue"
                fill="#2979FF"
                radius={[8, 8, 0, 0]}
              />

              <Bar
                dataKey="profit"
                fill="#00E5C3"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        <div className="chart-card">

          <h2>Store Distribution</h2>

          <ResponsiveContainer width="100%" height={350}>
            <RePieChart>

              <Pie
                data={pieData}
                dataKey="value"
                innerRadius={70}
                outerRadius={120}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />

            </RePieChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
};

export default DashboardPage;