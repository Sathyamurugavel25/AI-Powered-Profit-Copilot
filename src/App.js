import React, { useState } from "react";
import { DataProvider } from "./context/DataContext";
import {
  
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "./components/Layout";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import PricingPage from "./pages/PricingPage";
import AICopilotPage from "./pages/AICopilotPage";
import SmartAlertsPage from "./pages/AlertsPage";
import InventoryPage from "./pages/InventoryPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {

  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route
            path="*"
            element={<LoginPage onLogin={handleLogin} />}
          />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <DataProvider>
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <Layout
              user={user}
              onLogout={handleLogout}
            />
          }
        >
          <Route
            path="/"
            element={
              <Navigate
                to="/dashboard"
                replace
              />
            }
          />

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/products"
            element={<ProductsPage />}
          />

          <Route
            path="/pricing"
            element={<PricingPage />}
          />

          <Route
            path="/ai"
            element={<AICopilotPage />}
          />

          <Route
            path="/alerts"
            element={<SmartAlertsPage />}
          />

          <Route
            path="/inventory"
            element={<InventoryPage />}
          />

          <Route
           path="/settings"
           element={
           <SettingsPage
            user={user}
            setUser={setUser}
            onLogout={handleLogout}
          />
          }
        />
        </Route>
      </Routes>
    </BrowserRouter>
    </DataProvider>
  );
}