import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const titleKeyMap = {
  "/dashboard": "nav.overview",
  "/dashboard/profile": "nav.profile",
  "/dashboard/soil": "nav.soil",
  "/dashboard/crops": "nav.crops",
  "/dashboard/disease": "nav.disease",
  "/dashboard/assistant": "nav.assistant",
  "/dashboard/weather": "nav.weather",
  "/dashboard/market": "nav.market",
  "/dashboard/booking": "nav.booking",
  "/dashboard/schemes": "nav.schemes",
  "/dashboard/finance": "nav.finance",
  "/dashboard/tasks": "nav.tasks",
  "/dashboard/analytics": "nav.analytics",
};

const COLLAPSE_KEY = "khetsetu_sidebar_collapsed";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === "true");
  const { theme } = useTheme();
  const location = useLocation();
  const titleKey = titleKeyMap[location.pathname];

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div
      className="h-screen flex overflow-hidden"
      style={{
        background: theme === "dark"
          ? "linear-gradient(160deg, #0f0d09 0%, #1a1208 50%, #0c0904 100%)"
          : "linear-gradient(160deg, #f5f9f2 0%, #fdf8ee 35%, #f5f9f2 65%, #fef9ee 100%)",
      }}
    >
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
      />

      <div
        className={`flex-1 min-w-0 h-screen flex flex-col transition-all duration-300 ease-out ${collapsed ? "lg:ml-[72px]" : "lg:ml-[268px]"
          }`}
      >
        <Topbar
          titleKey={titleKey}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main
          id="main-content"
          className="flex-1 overflow-y-auto"
          style={{
            padding: "clamp(1.25rem, 3vw, 2rem)",
          }}
        >
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
