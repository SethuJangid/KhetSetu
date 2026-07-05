import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";

/* Kisan-themed accent configs */
const ACCENT_CONFIG = {
  forest: {
    iconBg: "linear-gradient(135deg, #27bc32 0%, #047857 100%)",
    iconGlow: "0 0 20px rgba(39,188,50,0.45), 0 4px 12px rgba(39,188,50,0.2)",
    accentLine: "#27bc32",
    hoverBorder: "rgba(39,188,50,0.32)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(39,188,50,0.14)",
    lightBg: "rgba(39,188,50,0.06)",
  },
  harvest: {
    iconBg: "linear-gradient(135deg, #d9a03d 0%, #875212 100%)",
    iconGlow: "0 0 20px rgba(200,134,30,0.5), 0 4px 12px rgba(200,134,30,0.25)",
    accentLine: "#d9a03d",
    hoverBorder: "rgba(200,134,30,0.35)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(200,134,30,0.14)",
    lightBg: "rgba(200,134,30,0.06)",
  },
  sky: {
    iconBg: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
    iconGlow: "0 0 20px rgba(56,189,248,0.4), 0 4px 12px rgba(56,189,248,0.2)",
    accentLine: "#38bdf8",
    hoverBorder: "rgba(56,189,248,0.32)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(56,189,248,0.12)",
    lightBg: "rgba(56,189,248,0.06)",
  },
  terracotta: {
    iconBg: "linear-gradient(135deg, #ea580c 0%, #9a3412 100%)",
    iconGlow: "0 0 20px rgba(234,88,12,0.4), 0 4px 12px rgba(234,88,12,0.2)",
    accentLine: "#ea580c",
    hoverBorder: "rgba(234,88,12,0.32)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(234,88,12,0.12)",
    lightBg: "rgba(234,88,12,0.06)",
  },
  violet: {
    iconBg: "linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)",
    iconGlow: "0 0 20px rgba(168,85,247,0.4), 0 4px 12px rgba(168,85,247,0.2)",
    accentLine: "#a855f7",
    hoverBorder: "rgba(168,85,247,0.32)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(168,85,247,0.12)",
    lightBg: "rgba(168,85,247,0.06)",
  },
  emerald: {
    iconBg: "linear-gradient(135deg, #34d399 0%, #065f46 100%)",
    iconGlow: "0 0 20px rgba(52,211,153,0.4), 0 4px 12px rgba(52,211,153,0.2)",
    accentLine: "#34d399",
    hoverBorder: "rgba(52,211,153,0.32)",
    hoverShadow: "0 4px 16px rgba(28,20,9,0.09), 0 20px 40px rgba(52,211,153,0.12)",
    lightBg: "rgba(52,211,153,0.06)",
  },
};

const StatCard = ({ label, value, sub, icon: Icon, accent = "forest", trend }) => {
  const cfg = ACCENT_CONFIG[accent] || ACCENT_CONFIG.forest;
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const baseBg = isDark ? "rgba(26,18,8,0.98)" : "#ffffff";
  const baseBorder = isDark ? "rgba(200,134,30,0.1)" : "rgba(220,210,196,0.7)";
  const baseShadow = isDark
    ? "0 1px 4px rgba(0,0,0,0.45), 0 8px 20px rgba(0,0,0,0.22)"
    : "0 1px 3px rgba(28,20,9,0.05), 0 8px 20px rgba(28,20,9,0.07)";

  return (
    <div
      className="group relative rounded-2xl p-6 transition-all duration-300 cursor-default overflow-hidden"
      style={{ background: baseBg, border: `1px solid ${baseBorder}`, boxShadow: baseShadow }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px) scale(1.01)";
        e.currentTarget.style.boxShadow = cfg.hoverShadow;
        e.currentTarget.style.borderColor = cfg.hoverBorder;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = baseShadow;
        e.currentTarget.style.borderColor = baseBorder;
      }}
    >
      {/* Top shimmer line */}
      <div
        className="absolute top-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${cfg.accentLine}, transparent)` }}
      />

      {/* Subtle accent bg spot */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 100% 0%, ${cfg.lightBg.replace("0.06", "0.18")} 0%, transparent 70%)` }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p
            className="font-bold uppercase tracking-wider mb-3 truncate"
            style={{
              fontSize: "0.65rem",
              color: isDark ? "rgba(200,134,30,0.55)" : "rgba(107,82,48,0.65)",
              letterSpacing: "0.1em",
            }}
          >
            {label}
          </p>
          <p
            className="font-display font-extrabold leading-none mb-2"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              color: isDark ? "#f5e8c8" : "#1c1409",
              letterSpacing: "-0.025em",
            }}
          >
            {value}
          </p>
          {sub && (
            <p
              className="truncate"
              style={{ fontSize: "0.8125rem", color: isDark ? "rgba(200,134,30,0.5)" : "rgba(107,82,48,0.6)" }}
            >
              {sub}
            </p>
          )}
          {trend !== undefined && (
            <span
              className="inline-flex items-center gap-1 mt-2 rounded-full px-2.5 py-0.5 text-xs font-bold"
              style={{
                background: trend >= 0 ? "rgba(39,188,50,0.12)" : "rgba(244,63,94,0.12)",
                color: trend >= 0 ? "#187a1f" : "#be123c",
              }}
            >
              {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
            </span>
          )}
        </div>

        {Icon && (
          <div
            className="shrink-0 flex items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110"
            style={{ width: 56, height: 56, background: cfg.iconBg, boxShadow: cfg.iconGlow }}
          >
            <Icon size={26} className="text-white" strokeWidth={2} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
