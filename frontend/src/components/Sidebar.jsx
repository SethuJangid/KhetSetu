import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  UserCircle,
  Sprout,
  ListTree,
  Bug,
  MessageCircleHeart,
  CloudSun,
  LineChart,
  CalendarCheck2,
  Landmark,
  Wallet,
  ClipboardList,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Wheat,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const NAV_GROUPS = [
  {
    key: "core",
    items: [{ to: "/dashboard", key: "overview", icon: LayoutDashboard, end: true }],
  },
  {
    key: "intelligence",
    items: [
      { to: "/dashboard/profile", key: "profile", icon: UserCircle },
      { to: "/dashboard/soil", key: "soil", icon: Sprout },
      { to: "/dashboard/crops", key: "crops", icon: ListTree },
      { to: "/dashboard/disease", key: "disease", icon: Bug },
      { to: "/dashboard/assistant", key: "assistant", icon: MessageCircleHeart },
      { to: "/dashboard/weather", key: "weather", icon: CloudSun },
    ],
  },
  {
    key: "operations",
    items: [
      { to: "/dashboard/market", key: "market", icon: LineChart },
      { to: "/dashboard/booking", key: "booking", icon: CalendarCheck2 },
      { to: "/dashboard/schemes", key: "schemes", icon: Landmark },
      { to: "/dashboard/finance", key: "finance", icon: Wallet },
      { to: "/dashboard/tasks", key: "tasks", icon: ClipboardList },
    ],
  },
  {
    key: "growth",
    items: [{ to: "/dashboard/analytics", key: "analytics", icon: BarChart3 }],
  },
];

const Sidebar = ({ open, onClose, collapsed, onToggleCollapsed }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => { logout(); navigate("/login"); };

  const initials = (user?.name || "")
    .split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(15,10,4,0.75)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed z-40 top-0 left-0 h-screen flex flex-col transition-all duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 ${collapsed ? "w-[72px]" : "w-[268px]"}`}
        style={{
          /* Deep earthy wood — like a khet ki mitti at night */
          background: "linear-gradient(200deg, #1a1208 0%, #110e06 45%, #0c0904 100%)",
          borderRight: "1px solid rgba(200,134,30,0.12)",
          boxShadow: "6px 0 48px rgba(0,0,0,0.6)",
        }}
      >
        {/* Subtle field-row texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(200,134,30,0.8) 28px, rgba(200,134,30,0.8) 29px)",
          }}
        />

        {/* === LOGO === */}
        <div
          className={`relative flex items-center transition-all duration-300 ${collapsed ? "justify-center px-3 py-5" : "justify-between px-5 py-5"
            }`}
          style={{ borderBottom: "1px solid rgba(200,134,30,0.1)" }}
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* Logo icon — wheat sheaf feel */}
            <div
              className="shrink-0 flex items-center justify-center rounded-xl relative"
              style={{
                width: collapsed ? 40 : 44,
                height: collapsed ? 40 : 44,
                background: "linear-gradient(135deg, #d9a03d 0%, #875212 100%)",
                boxShadow: "0 0 20px rgba(200,134,30,0.5), 0 4px 12px rgba(200,134,30,0.25)",
              }}
            >
              <Wheat size={collapsed ? 20 : 22} className="text-white" strokeWidth={2.5} />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p
                  className="font-display font-extrabold truncate leading-tight"
                  style={{ fontSize: "1.0625rem", color: "#f5e8c8" }}
                >
                  {t("app.name")}
                </p>
                <p
                  className="truncate uppercase"
                  style={{ fontSize: "0.6rem", color: "rgba(200,134,30,0.6)", letterSpacing: "0.14em", fontWeight: 700 }}
                >
                  {t("app.tagline")}
                </p>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              onClick={onToggleCollapsed}
              className="hidden lg:flex w-8 h-8 rounded-lg items-center justify-center shrink-0 transition-all duration-200 hover:scale-105"
              style={{ color: "rgba(200,134,30,0.5)", background: "rgba(200,134,30,0.08)", border: "1px solid rgba(200,134,30,0.12)" }}
              title={t("common.collapse")}
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {collapsed && (
          <button
            onClick={onToggleCollapsed}
            className="hidden lg:flex mx-auto mt-3 w-8 h-8 rounded-lg items-center justify-center transition-all duration-200 hover:scale-105"
            style={{ color: "rgba(200,134,30,0.5)", background: "rgba(200,134,30,0.08)", border: "1px solid rgba(200,134,30,0.12)" }}
            title={t("common.expand")}
          >
            <ChevronRight size={16} />
          </button>
        )}

        {/* === NAV === */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin px-2.5 py-4 space-y-4 relative">
          {NAV_GROUPS.map((group) => (
            <div key={group.key}>
              {!collapsed && (
                <p
                  className="px-3 mb-1.5"
                  style={{
                    fontSize: "0.58rem", fontWeight: 800, textTransform: "uppercase",
                    letterSpacing: "0.14em", color: "rgba(200,134,30,0.4)",
                  }}
                >
                  {t(`navGroups.${group.key}`)}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map(({ to, key, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={onClose}
                    title={collapsed ? t(`nav.${key}`) : undefined}
                  >
                    {({ isActive }) => (
                      <div
                        className={`relative flex items-center rounded-xl transition-all duration-200 ${collapsed ? "justify-center px-0 py-2.5 mx-1" : "gap-3 px-3 py-2.5"
                          }`}
                        style={{
                          background: isActive
                            ? "linear-gradient(135deg, rgba(200,134,30,0.2) 0%, rgba(135,82,18,0.14) 100%)"
                            : "transparent",
                          boxShadow: isActive ? "inset 0 0 0 1px rgba(200,134,30,0.22)" : "none",
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) e.currentTarget.style.background = "rgba(200,134,30,0.07)";
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) e.currentTarget.style.background = "transparent";
                        }}
                      >
                        {/* Active left indicator */}
                        {isActive && (
                          <span
                            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full"
                            style={{
                              width: 3, height: "65%",
                              background: "linear-gradient(180deg, #fbbf24, #d9a03d)",
                              boxShadow: "0 0 10px rgba(200,134,30,0.8)",
                            }}
                          />
                        )}
                        <Icon
                          size={18}
                          strokeWidth={isActive ? 2.5 : 2}
                          className="shrink-0 transition-all duration-200"
                          style={{
                            color: isActive ? "#fbbf24" : "rgba(245,232,200,0.45)",
                            filter: isActive ? "drop-shadow(0 0 6px rgba(251,191,36,0.6))" : "none",
                          }}
                        />
                        {!collapsed && (
                          <span
                            className="truncate"
                            style={{
                              fontSize: "0.875rem",
                              fontWeight: isActive ? 600 : 500,
                              color: isActive ? "#f5e8c8" : "rgba(245,232,200,0.55)",
                            }}
                          >
                            {t(`nav.${key}`)}
                          </span>
                        )}
                      </div>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* === FOOTER === */}
        <div
          className="px-2.5 py-4 relative"
          style={{ borderTop: "1px solid rgba(200,134,30,0.1)" }}
        >
          <div className={`flex mb-3 ${collapsed ? "justify-center" : "justify-between items-center"}`}>
            {!collapsed && (
              <span style={{ fontSize: "0.6rem", color: "rgba(200,134,30,0.4)", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
                {t("common.theme") || "Theme"}
              </span>
            )}
            <ThemeToggle compact />
          </div>

          {!collapsed ? (
            <div
              className="rounded-xl p-3 flex items-center gap-3"
              style={{
                background: "rgba(200,134,30,0.07)",
                border: "1px solid rgba(200,134,30,0.12)",
              }}
            >
              <div
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold"
                style={{
                  background: "linear-gradient(135deg, #d9a03d 0%, #875212 100%)",
                  boxShadow: "0 0 12px rgba(200,134,30,0.4)",
                  fontSize: "0.8125rem",
                }}
              >
                {initials || "?"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold truncate" style={{ color: "#f5e8c8" }}>
                  {user?.name}
                </p>
                <p className="truncate" style={{ fontSize: "0.72rem", color: "rgba(200,134,30,0.5)" }}>
                  {user?.email}
                </p>
              </div>
              <button
                onClick={handleLogout}
                title={t("common.logout")}
                className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ color: "rgba(244,63,94,0.6)", background: "rgba(244,63,94,0.08)" }}
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              title={t("common.logout")}
              className="w-full flex items-center justify-center py-2.5 rounded-xl transition-all duration-200 hover:scale-105"
              style={{ color: "rgba(244,63,94,0.6)", background: "rgba(244,63,94,0.07)" }}
            >
              <LogOut size={17} />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
