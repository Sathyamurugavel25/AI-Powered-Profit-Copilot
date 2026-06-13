// src/components/Layout.js
import React from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const NAVS = [
  {
    group: "Analytics",
    items: [
      { to: "/dashboard", label: "Overview", icon: "grid" },
      { to: "/products", label: "Products", icon: "box" },
    ],
  },

  {
    group: "Tools",
    items: [
      { to: "/pricing", label: "Pricing Engine", icon: "dollar" },
      { to: "/ai", label: "AI Copilot", icon: "star" },
    ],
  },

  {
    group: "Management",
    items: [
      { to: "/alerts", label: "Smart Alerts", icon: "bell", badge: 3 },
      { to: "/inventory", label: "Inventory & Cost", icon: "table" },
    ],
  },

  {
    group: "System",
    items: [
      
      { to: "/settings", label: "Settings", icon: "settings" },
    ],
  },
];

const PAGE_META = {
  "/dashboard": [
    "Overview Dashboard",
    "Live Revenue, Profit & Margin Analytics"
  ],

  "/products": [
    "Product Analytics",
    "Store Performance Intelligence"
  ],

  "/pricing": [
    "Pricing Engine",
    "AI Profit Optimization"
  ],

  "/ai": [
    "AI Copilot",
    "Business Advisor Powered by Gemini"
  ],

  "/alerts": [
    "Smart Alerts",
    "Danger Zone & Risk Monitoring"
  ],

  "/inventory": [
    "Inventory & Cost Management",
    "Track Costs, Stock & Profitability"
  ],

  "/upload": [
    "Dataset Upload",
    "Upload CSV & Refresh Dashboard"
  ],

  "/settings": [
    "Settings",
    "Platform Preferences & Configuration"
  ],
};

function Icon({ name }) {
  const icons = {
    grid:   <><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></>,
    box:    <><path d="M2 5l6-3 6 3v6l-6 3-6-3V5z"/><path d="M8 2v14M2 5l6 3 6-3"/></>,
    dollar: <><circle cx="8" cy="8" r="6"/><path d="M8 4v8M6.5 6h2.25a1.25 1.25 0 010 2.5H7a1 1 0 000 2H9.5"/></>,
    star:   <path d="M8 1l1.8 3.6 4 .6-2.9 2.8.7 4L8 10l-3.6 2 .7-4L2.2 5.2l4-.6z"/>,
    bell:   <><path d="M8 1a5 5 0 015 5c0 3.5 1.5 4.5 1.5 4.5h-13S3 9.5 3 6a5 5 0 015-5z"/><path d="M6.5 13.5a1.5 1.5 0 003 0"/></>,
    table:  <><rect x="1" y="1" width="14" height="14" rx="2"/><path d="M1 6h14M6 6v9"/></>,
    upload: (
  <>
    <path d="M8 2v8"/>
    <path d="M5 5l3-3 3 3"/>
    <path d="M2 12v2h12v-2"/>
  </>
),

settings: (
  <>
    <circle cx="8" cy="8" r="2"/>
    <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M3 13l1.5-1.5M11.5 4.5L13 3"/>
  </>
),
    logout: <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6"/>,
  };
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" style={{width:16,height:16}}>
      {icons[name]}
    </svg>
  );
}

export default function Layout({ user, onLogout }) {
  const location = useLocation();
  const { showToast } = useToast();
  const [title, sub] = PAGE_META[location.pathname] || ["Dashboard", ""];
  const initials = (user?.name || "PC").split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">📊</div>
          <div>
            <div className="brand-name">Profit Copilot</div>
            <div className="brand-tag">AI Platform</div>
          </div>
        </div>

        <nav className="nav-section">
          {NAVS.map(g => (
            <div key={g.group}>
              <span className="nav-group-label">{g.group}</span>
              {g.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({isActive})=>`nav-item${isActive?" active":""}`}
                >
                  <span className="nav-icon"><Icon name={item.icon}/></span>
                  <span>{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="u-avatar">{initials}</div>
            <div className="u-meta">
              <div className="u-name">{user?.name || "Seller"}</div>
              <div className="u-plan">Pro Plan · Active</div>
            </div>
           <svg
               className="logout-btn"
               onClick={() => {
                   localStorage.removeItem("user");   // ✅ HERE
                   window.location.href = "/";        // ✅ HERE
               }}
            >
              viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6"/>
            </svg>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">
            <div className="topbar-page">{title}</div>
            <div className="topbar-sub">{sub}</div>
          </div>
          <div className="topbar-right">
            <div className="live-pill"><div className="live-dot"/>LIVE</div>
            <button className="btn" onClick={()=>showToast("🔄 Syncing Amazon & Shopify...")}>↻ Sync</button>
            <button className="btn btn-primary" onClick={()=>showToast("📤 Report exported!")}>Export PDF</button>
          </div>
        </div>
        <div className="page-content"><Outlet/></div>
      </div>
    </div>
    
  );
}