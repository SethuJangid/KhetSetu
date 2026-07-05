import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Wheat } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Topbar = ({ titleKey, onMenuClick }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = document.getElementById("main-content");
    if (!el) return;
    const handler = () => setScrolled(el.scrollTop > 8);
    el.addEventListener("scroll", handler);
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const initials = (user?.name || "")
    .split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const title = titleKey ? t(titleKey) : t("app.name");
  const isDark = theme === "dark";

  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-4 px-5 lg:px-7 py-3 transition-all duration-300"
      style={{
        background: isDark
          ? scrolled ? "rgba(15,10,4,0.97)" : "rgba(15,10,4,0.88)"
          : scrolled ? "rgba(250,247,242,0.97)" : "rgba(250,247,242,0.88)",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        borderBottom: isDark
          ? "1px solid rgba(200,134,30,0.1)"
          : "1px solid rgba(200,134,30,0.15)",
        boxShadow: scrolled
          ? isDark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 20px rgba(28,20,9,0.08)"
          : "none",
      }}
    >
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 hover:scale-105"
        style={{
          background: isDark ? "rgba(200,134,30,0.1)" : "rgba(28,20,9,0.06)",
          border: isDark ? "1px solid rgba(200,134,30,0.15)" : "1px solid rgba(200,134,30,0.2)",
          color: isDark ? "rgba(245,232,200,0.7)" : "#6b5230",
        }}
        aria-label={t("common.menu")}
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <h1
          className="font-display font-extrabold truncate"
          style={{
            fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)",
            color: isDark ? "#f5e8c8" : "#1c1409",
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </h1>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 shrink-0">
        <ThemeToggle />
        <LanguageSwitcher />

        {/* Farmer avatar — earthy golden */}
        <button
          onClick={() => navigate("/dashboard/profile")}
          title={t("common.myAccount")}
          className="relative flex items-center justify-center rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
          style={{
            width: 40, height: 40,
            background: "linear-gradient(135deg, #d9a03d 0%, #875212 100%)",
            boxShadow: "0 0 0 2px rgba(200,134,30,0.35), 0 4px 12px rgba(200,134,30,0.3)",
            fontSize: "0.8125rem",
          }}
        >
          {initials || "?"}
          {/* Online dot */}
          <span
            className="absolute bottom-0 right-0 rounded-full border-2"
            style={{
              width: 10, height: 10,
              background: "#27bc32",
              borderColor: isDark ? "#0f0d09" : "#faf7f2",
              boxShadow: "0 0 6px rgba(39,188,50,0.7)",
            }}
          />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
