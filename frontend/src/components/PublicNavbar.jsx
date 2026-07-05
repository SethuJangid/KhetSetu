import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Leaf, Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const PublicNavbar = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isDark = theme === "dark";

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? isDark
            ? "rgba(15,10,4,0.97)"
            : "rgba(250,247,242,0.97)"
          : isDark
            ? "rgba(15,10,4,0.72)"
            : "rgba(250,247,242,0.72)",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        borderBottom: scrolled
          ? isDark
            ? "1px solid rgba(200,134,30,0.1)"
            : "1px solid rgba(200,134,30,0.18)"
          : "1px solid transparent",
        boxShadow: scrolled
          ? isDark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 20px rgba(28,20,9,0.08)"
          : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-18 lg:h-20 flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 transition-transform duration-200 hover:scale-105">
          <div
            className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #059669 100%)",
              boxShadow: "0 4px 14px rgba(34,197,94,0.4)",
            }}
          >
            <Leaf size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span
            className="font-display font-extrabold"
            style={{
              fontSize: "1.125rem",
              color: isDark ? "#f8fafc" : "#0f172a",
              letterSpacing: "-0.02em",
            }}
          >
            {t("app.name")}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {["features", "howItWorks", "about"].map((key) => (
            <a
              key={key}
              href={`#${key === "howItWorks" ? "how-it-works" : key}`}
              className="transition-all duration-200 hover:scale-105"
              style={{ color: isDark ? "rgba(248,250,252,0.65)" : "#64748b" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#16a34a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isDark ? "rgba(248,250,252,0.65)" : "#64748b";
              }}
            >
              {t(`publicNav.${key}`)}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center font-semibold rounded-xl px-4 py-2.5 transition-all duration-200 hover:scale-105 text-sm"
            style={{
              color: isDark ? "rgba(248,250,252,0.7)" : "#475569",
              background: isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.05)",
            }}
          >
            {t("publicNav.login")}
          </Link>
          <Link
            to="/register"
            className="hidden sm:inline-flex items-center font-bold rounded-xl px-5 py-2.5 text-white transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 text-sm"
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #059669 100%)",
              boxShadow: "0 4px 16px rgba(34,197,94,0.35)",
            }}
          >
            {t("publicNav.getStarted")}
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="sm:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
            style={{
              background: isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.06)",
              border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(203,213,225,0.6)",
              color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
            }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="sm:hidden px-6 py-6 space-y-4 animate-scale-in"
          style={{
            background: isDark ? "rgba(10,15,30,0.97)" : "rgba(248,250,252,0.97)",
            borderTop: isDark ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(226,232,240,0.8)",
            backdropFilter: "blur(20px)",
          }}
        >
          {["features", "howItWorks", "about"].map((key) => (
            <a
              key={key}
              href={`#${key === "howItWorks" ? "how-it-works" : key}`}
              onClick={() => setOpen(false)}
              className="block text-base font-semibold py-2 rounded-xl px-3 transition-all duration-200"
              style={{
                color: isDark ? "rgba(248,250,252,0.8)" : "#475569",
              }}
            >
              {t(`publicNav.${key}`)}
            </a>
          ))}
          <div
            className="pt-4 space-y-3"
            style={{ borderTop: isDark ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(226,232,240,0.7)" }}
          >
            <div className="flex gap-3">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="block text-center text-base font-semibold py-3 rounded-xl transition-all duration-200"
              style={{
                color: isDark ? "rgba(248,250,252,0.7)" : "#475569",
                background: isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.05)",
              }}
            >
              {t("publicNav.login")}
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center font-bold text-white rounded-xl py-3 transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #22c55e 0%, #059669 100%)",
                boxShadow: "0 4px 16px rgba(34,197,94,0.35)",
              }}
            >
              {t("publicNav.getStarted")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
