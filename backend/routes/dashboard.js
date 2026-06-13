import React, { useEffect, useState } from 'react';
import { dashboardAPI } from '../services/api';
import { TrendingUp, Activity, PieChart, ShoppingCart, Box, Zap, RefreshCw } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, PieChart as RePie, Pie, Cell } from 'recharts';

const DashboardPage = () => {
  const [data, setData] = useState(null);

  // Match the graph data from your target image
  const trendData = [
    { name: '1', rev: 30, prof: 20 }, { name: '2', rev: 45, prof: 35 },
    { name: '3', rev: 60, prof: 50 }, { name: '4', rev: 55, prof: 40 },
    { name: '5', rev: 70, prof: 60 }, { name: '6', rev: 85, prof: 75 },
  ];

  const pieData = [{ name: 'Amazon', value: 46 }, { name: 'Other', value: 54 }];
  const COLORS = ['#2979ff', '#1e2638'];

  useEffect(() => {
    dashboardAPI.getOverview().then(res => setData(res.data.data));
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white p-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Overview</h1>
          <p className="text-gray-500 text-sm">Logic Ledger · Profit Intelligence Platform</p>
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-widest">
          Last sync: 2 min ago <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Main Grid: 3x2 Cards */}
      <div className="dashboard-cards">
        {/* Total Revenue Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50 relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Revenue</span>
            <div className="p-2 bg-orange-500/10 rounded-xl text-orange-500"><TrendingUp size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold mb-1">{data?.revenue || "₹23,84,475"}</h2>
          <p className="text-gray-500 text-xs">+14.2% vs last month</p>
          <div className="absolute bottom-0 right-0 w-32 h-16 bg-blue-500/5 blur-3xl rounded-full"></div>
        </div>

        {/* Net Profit Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50 group hover:border-[#00e5c3]/50 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Net Profit</span>
            <div className="p-2 bg-[#00e5c3]/10 rounded-xl text-[#00e5c3]"><Activity size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold text-[#00e5c3] mb-1">{data?.profit || "₹1,82,700"}</h2>
          <p className="text-gray-500 text-xs">+8.6% vs last month</p>
        </div>

        {/* Avg Margin Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50 group hover:border-pink-500/50 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Avg Margin</span>
            <div className="p-2 bg-pink-500/10 rounded-xl text-pink-500"><PieChart size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold text-yellow-400 mb-1">{data?.margin || "5.6%"}</h2>
          <p className="text-gray-500 text-xs">Target: 20%+</p>
        </div>

        {/* Ad Spend Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Ad Spend</span>
            <div className="p-2 bg-purple-500/10 rounded-xl text-purple-500"><Zap size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold mb-1">₹4,76,900</h2>
          <p className="text-gray-500 text-xs">ROAS 3.2x avg</p>
        </div>

        {/* Active Products Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Active Products</span>
            <div className="p-2 bg-orange-500/10 rounded-xl text-orange-400"><Box size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold mb-1">8</h2>
          <p className="text-gray-500 text-xs">4 need attention</p>
        </div>

        {/* Total Orders Card */}
        <div className="bg-[#141924] p-6 rounded-3xl border border-gray-800/50">
          <div className="flex justify-between items-start mb-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Orders</span>
            <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400"><ShoppingCart size={20} /></div>
          </div>
          <h2 className="text-4xl font-bold text-pink-500 mb-1">3,525</h2>
          <p className="text-gray-500 text-xs">+22% this month</p>
        </div>
      </div>

      {/* Bottom Section: Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#141924] p-8 rounded-3xl border border-gray-800/50">
          <h3 className="text-lg font-bold mb-6">Revenue & Profit Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <XAxis dataKey="name" hide />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#0b0e14', border: 'none' }} />
                <Bar dataKey="rev" fill="#2979ff" radius={[4, 4, 0, 0]} />
                <Bar dataKey="prof" fill="#00e5c3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#141924] p-8 rounded-3xl border border-gray-800/50 flex flex-col items-center">
          <h3 className="text-lg font-bold w-full text-left mb-6">Platform Split</h3>
          <div className="relative h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <RePie>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((e, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
              </RePie>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">46%</span>
              <span className="text-gray-500 text-[10px] uppercase">Amazon</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;