import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Sprout, CloudSun, ListTree, TrendingUp,
  ClipboardList, Activity, ArrowRight,
  CheckCircle2, Clock, Wheat, Sun, Moon, Sunset,
} from "lucide-react";
import StatCard from "../components/StatCard.jsx";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 5) return { text: "Raat Mubarak", emoji: "🌙", color: "#a855f7" };
  if (h < 12) return { text: "Subah Mubarak", emoji: "🌅", color: "#d9a03d" };
  if (h < 17) return { text: "Dophar Mubarak", emoji: "☀️", color: "#f59e0b" };
  if (h < 20) return { text: "Shaam Mubarak", emoji: "🌤", color: "#ea580c" };
  return { text: "Raat Mubarak", emoji: "🌙", color: "#a855f7" };
};

const Overview = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [soil, setSoil] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [finance, setFinance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.get("/soil/latest"),
      api.get("/tasks"),
      api.get("/finance/summary"),
    ]).then(([soilRes, tasksRes, financeRes]) => {
      if (soilRes.status === "fulfilled") setSoil(soilRes.value.data.latest);
      if (tasksRes.status === "fulfilled") setTasks(tasksRes.value.data.tasks || []);
      if (financeRes.status === "fulfilled") setFinance(financeRes.value.data);
      setLoading(false);
    });
  }, []);

  const pendingTasks = tasks.filter((t) => t.status === "Pending");
  const firstName = user?.name?.split(" ")[0] || "";
  const greeting = getGreeting();
  const isDark = theme === "dark";

  const gradeColor = { A: "#187a1f", B: "#d9a03d", C: "#ea580c", D: "#be123c" };

  /* Card style tokens */
  const c = {
    bg: isDark ? "rgba(26,18,8,0.98)" : "#ffffff",
    border: isDark ? "rgba(200,134,30,0.1)" : "rgba(220,210,196,0.7)",
    text: isDark ? "#f5e8c8" : "#1c1409",
    muted: isDark ? "rgba(200,134,30,0.55)" : "rgba(107,82,48,0.65)",
    divider: isDark ? "rgba(200,134,30,0.08)" : "rgba(220,210,196,0.5)",
    shadow: isDark
      ? "0 1px 4px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.25)"
      : "0 1px 3px rgba(28,20,9,0.05), 0 8px 24px rgba(28,20,9,0.08)",
  };

  return (
    <div className="space-y-6 animate-slide-up-fade">

      {/* ══ HERO GREETING ══ */}
      <div
        className="relative rounded-3xl overflow-hidden p-7 lg:p-10"
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(26,18,8,0.98) 0%, rgba(15,10,4,0.98) 100%)"
            : "linear-gradient(135deg, #f5f9f2 0%, #fdf8ee 50%, #fafaf5 100%)",
          border: isDark ? "1px solid rgba(200,134,30,0.12)" : "1px solid rgba(200,134,30,0.22)",
          boxShadow: c.shadow,
        }}
      >
        {/* Glow orbs */}
        <div className="absolute -top-14 -right-14 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${greeting.color}22 0%, transparent 70%)` }} />
        <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(39,188,50,0.15) 0%, transparent 70%)" }} />

        {/* Field row texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(200,134,30,1) 20px, rgba(200,134,30,1) 21px)" }} />

        <div className="relative z-10 flex items-center justify-between gap-8">
          <div>
            {/* Time-based greeting chip */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-4"
              style={{
                background: isDark ? `${greeting.color}18` : `${greeting.color}12`,
                border: `1px solid ${greeting.color}30`,
                fontSize: "0.75rem", fontWeight: 700, color: greeting.color, letterSpacing: "0.04em",
              }}
            >
              <span>{greeting.emoji}</span>
              {greeting.text}
            </div>

            <h2
              className="font-display font-extrabold leading-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: c.text, letterSpacing: "-0.025em" }}
            >
              Jai Kisan, {firstName}! 🙏
            </h2>
            <p className="mt-3 max-w-lg" style={{ fontSize: "1rem", color: c.muted, lineHeight: 1.65 }}>
              {t("overview.subtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Link
                to="/dashboard/soil"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-sm text-white transition-all duration-200 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg,#27bc32,#047857)",
                  boxShadow: "0 4px 16px rgba(39,188,50,0.35)",
                }}
              >
                <Sprout size={16} /> {t("overview.addSoilData")}
              </Link>
              <Link
                to="/dashboard/weather"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-sm transition-all duration-200 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  background: isDark ? "rgba(200,134,30,0.12)" : "rgba(200,134,30,0.1)",
                  border: `1px solid ${c.border}`,
                  color: isDark ? "#f5e8c8" : "#6b5230",
                }}
              >
                <CloudSun size={16} /> Mausam Dekho
              </Link>
            </div>
          </div>

          {/* Big wheat icon */}
          <div
            className="hidden lg:flex w-24 h-24 rounded-3xl items-center justify-center shrink-0 animate-bounce-soft text-4xl"
            style={{
              background: "linear-gradient(135deg,#d9a03d,#875212)",
              boxShadow: "0 0 40px rgba(200,134,30,0.45), 0 8px 24px rgba(200,134,30,0.25)",
            }}
          >
            🌾
          </div>
        </div>
      </div>

      {/* ══ STAT CARDS ══ */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label={t("overview.soilHealth")}
          value={
            soil ? (
              <span style={{ color: gradeColor[soil.analysis.soilGrade] || c.text }}>
                {soil.analysis.soilHealthScore}/100
              </span>
            ) : "—"
          }
          sub={soil ? `Grade ${soil.analysis.soilGrade} · ${soil.analysis.fertilityStatus}` : t("overview.noSoilData")}
          icon={Sprout}
          accent="forest"
        />
        <StatCard
          label={t("overview.expectedProfit")}
          value={finance ? `₹${finance.profit.toLocaleString("en-IN")}` : "—"}
          sub={finance ? `ROI ${finance.roi}%` : t("overview.addTransactions")}
          icon={TrendingUp}
          accent="harvest"
        />
        <StatCard
          label={t("overview.pendingTasks")}
          value={loading ? "…" : pendingTasks.length}
          sub={pendingTasks[0]?.title || t("overview.allCaughtUp")}
          icon={ClipboardList}
          accent="sky"
        />
        <StatCard
          label={t("overview.recommendedCrops")}
          value={soil ? "Dekho →" : "—"}
          sub={t("overview.basedOnSoil")}
          icon={ListTree}
          accent="terracotta"
        />
      </div>

      {/* ══ MAIN CONTENT ══ */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* AI / Soil Summary */}
        <div
          className="lg:col-span-2 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1"
          style={{ background: c.bg, border: `1px solid ${c.border}`, boxShadow: c.shadow }}
        >
          <div className="flex items-center gap-4 mb-6 pb-5" style={{ borderBottom: `1px solid ${c.divider}` }}>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg,#27bc32,#047857)", boxShadow: "0 4px 16px rgba(39,188,50,0.35)" }}
            >
              <Activity size={22} className="text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold" style={{ fontSize: "1.125rem", color: c.text }}>
                {t("overview.aiSummary")}
              </h3>
              <p style={{ fontSize: "0.8rem", color: c.muted }}>AI se kheti ki salah</p>
            </div>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[80, 65, 50].map((w, i) => (
                <div key={i} className="h-5 rounded-lg skeleton" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : soil ? (
            <div className="space-y-4" style={{ fontSize: "0.9375rem", color: c.muted, lineHeight: 1.7 }}>
              <p>
                Aapki mitti ka grade{" "}
                <span className="font-bold px-2 py-0.5 rounded-lg" style={{ color: gradeColor[soil.analysis.soilGrade] || c.text, background: `${gradeColor[soil.analysis.soilGrade]}15` }}>
                  Grade {soil.analysis.soilGrade}
                </span>{" "}
                hai, health score{" "}
                <span className="font-bold" style={{ color: c.text }}>{soil.analysis.soilHealthScore}/100</span>
                {" "}— fertility{" "}
                <span className="font-semibold" style={{ color: c.text }}>{soil.analysis.fertilityStatus?.toLowerCase()}</span> hai.
              </p>
              {soil.analysis.deficiencies?.length > 0 ? (
                <p>
                  <span className="font-semibold" style={{ color: "#ea580c" }}>Kami mili:</span>{" "}
                  {soil.analysis.deficiencies.join(", ")}.
                </p>
              ) : (
                <p className="font-semibold" style={{ color: "#187a1f" }}>Koi kami nahi — mitti behtareen hai! 🌱</p>
              )}
              <Link
                to="/dashboard/crops"
                className="inline-flex items-center gap-2 font-semibold rounded-xl px-4 py-2.5 mt-2 transition-all duration-200 hover:scale-105"
                style={{ background: "rgba(39,188,50,0.1)", color: "#187a1f", border: "1px solid rgba(39,188,50,0.2)", fontSize: "0.875rem" }}
              >
                {t("overview.seeCropRecs")} <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              <p style={{ fontSize: "0.9375rem", color: c.muted }}>Mitti ki jaankari add karein aur AI salah paayein.</p>
              <Link
                to="/dashboard/soil"
                className="inline-flex items-center gap-2 font-semibold rounded-xl px-5 py-3 text-white transition-all duration-200 hover:scale-105"
                style={{ background: "linear-gradient(135deg,#27bc32,#047857)", boxShadow: "0 4px 16px rgba(39,188,50,0.3)", fontSize: "0.9rem" }}
              >
                <Sprout size={18} /> {t("overview.addSoilData")}
              </Link>
            </div>
          )}
        </div>

        {/* Weather card — sky feel */}
        <div
          className="rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1"
          style={{
            background: isDark
              ? "linear-gradient(135deg,rgba(7,89,133,0.25) 0%,rgba(26,18,8,0.98) 100%)"
              : "linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 50%,#faf7f2 100%)",
            border: isDark ? "1px solid rgba(56,189,248,0.15)" : "1px solid rgba(56,189,248,0.28)",
            boxShadow: c.shadow,
          }}
        >
          <div className="flex items-center gap-4 mb-6 pb-5"
            style={{ borderBottom: isDark ? "1px solid rgba(56,189,248,0.1)" : "1px solid rgba(56,189,248,0.18)" }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg,#38bdf8,#0284c7)", boxShadow: "0 4px 16px rgba(56,189,248,0.35)" }}>
              <CloudSun size={22} className="text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold" style={{ fontSize: "1.125rem", color: c.text }}>
                {t("overview.currentWeather")}
              </h3>
              <p style={{ fontSize: "0.8rem", color: c.muted }}>Aaj ka mausam</p>
            </div>
          </div>

          <p style={{ fontSize: "0.9375rem", color: c.muted, lineHeight: 1.65 }}>
            {t("overview.weatherConnectNote")}
          </p>

          <Link
            to="/dashboard/weather"
            className="inline-flex items-center gap-2 font-semibold rounded-xl px-4 py-2.5 mt-6 transition-all duration-200 hover:scale-105"
            style={{ background: "rgba(56,189,248,0.1)", color: "#0284c7", border: "1px solid rgba(56,189,248,0.22)", fontSize: "0.875rem" }}
          >
            Mausam Dekho <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* ══ RECENT TASKS ══ */}
      <div
        className="rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1"
        style={{ background: c.bg, border: `1px solid ${c.border}`, boxShadow: c.shadow }}
      >
        <div className="flex items-center justify-between mb-6 pb-5" style={{ borderBottom: `1px solid ${c.divider}` }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg,#d9a03d,#875212)", boxShadow: "0 4px 16px rgba(200,134,30,0.35)" }}>
              <ClipboardList size={22} className="text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold" style={{ fontSize: "1.125rem", color: c.text }}>
                {t("overview.recentActivity")}
              </h3>
              <p style={{ fontSize: "0.8rem", color: c.muted }}>
                {tasks.length} kaam · {pendingTasks.length} baaki
              </p>
            </div>
          </div>

          {tasks.length > 0 && (
            <Link
              to="/dashboard/tasks"
              className="inline-flex items-center gap-1.5 font-semibold rounded-xl px-3.5 py-2 transition-all duration-200 hover:scale-105"
              style={{ fontSize: "0.8125rem", color: "#187a1f", background: "rgba(39,188,50,0.08)", border: "1px solid rgba(39,188,50,0.15)" }}
            >
              {t("common.viewAll")} <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-14 rounded-2xl skeleton" />)}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <div className="text-5xl mb-4">✅</div>
            <p className="font-semibold" style={{ color: c.text }}>Sab kaam ho gaya!</p>
            <p className="mt-1" style={{ fontSize: "0.875rem", color: c.muted }}>Aaram karo, kisan bhai 🙏</p>
          </div>
        ) : (
          <ul className="space-y-1">
            {tasks.slice(0, 6).map((task) => (
              <li
                key={task._id}
                className="flex items-center justify-between gap-6 rounded-xl px-4 py-3.5 transition-all duration-200"
                style={{ cursor: "default" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = isDark ? "rgba(200,134,30,0.06)" : "rgba(28,20,9,0.03)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {task.status === "Completed"
                    ? <CheckCircle2 size={20} style={{ color: "#27bc32", flexShrink: 0 }} />
                    : <Clock size={20} style={{ color: "#d9a03d", flexShrink: 0 }} />
                  }
                  <span className="truncate font-medium" style={{ fontSize: "0.9rem", color: c.text }}>
                    {task.title}
                  </span>
                </div>
                <span
                  className="shrink-0 rounded-full px-3 py-1 text-xs font-bold"
                  style={
                    task.status === "Completed"
                      ? { background: "rgba(39,188,50,0.1)", color: "#187a1f", border: "1px solid rgba(39,188,50,0.2)" }
                      : { background: "rgba(200,134,30,0.1)", color: "#875212", border: "1px solid rgba(200,134,30,0.2)" }
                  }
                >
                  {task.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Overview;
