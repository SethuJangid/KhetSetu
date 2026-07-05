import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const size = compact ? 36 : 40;
  const iconSize = compact ? 15 : 17;

  return (
    <button
      onClick={toggleTheme}
      className="relative rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
      style={{
        width: size, height: size,
        background: isDark
          ? "rgba(200,134,30,0.1)"
          : "rgba(255,255,255,0.9)",
        border: isDark
          ? "1px solid rgba(200,134,30,0.18)"
          : "1px solid rgba(200,134,30,0.22)",
        boxShadow: "0 2px 8px rgba(28,20,9,0.08)",
      }}
      aria-label="Toggle theme"
    >
      <Sun
        size={iconSize}
        className="absolute transition-all duration-400"
        style={{
          color: "#d9a03d",
          opacity: isDark ? 0 : 1,
          transform: isDark ? "scale(0) rotate(90deg)" : "scale(1) rotate(0deg)",
        }}
      />
      <Moon
        size={iconSize}
        className="absolute transition-all duration-400"
        style={{
          color: "#f5e8c8",
          opacity: isDark ? 1 : 0,
          transform: isDark ? "scale(1) rotate(0deg)" : "scale(0) rotate(-90deg)",
        }}
      />
    </button>
  );
}
