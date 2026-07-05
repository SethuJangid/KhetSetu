import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

/* Khet scene — SVG crop rows on the right panel */
const FieldIllustration = () => (
  <svg viewBox="0 0 480 520" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Sky gradient */}
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bfdbfe" />
        <stop offset="60%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
      <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4ade80" />
        <stop offset="100%" stopColor="#166534" />
      </linearGradient>
      <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a16207" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
      <radialGradient id="sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Sky */}
    <rect width="480" height="300" fill="url(#sky)" />

    {/* Sun */}
    <circle cx="380" cy="80" r="50" fill="url(#sun)" opacity="0.9" />
    <circle cx="380" cy="80" r="30" fill="#fef08a" />

    {/* Clouds */}
    <ellipse cx="80" cy="70" rx="55" ry="22" fill="white" opacity="0.75" />
    <ellipse cx="120" cy="58" rx="40" ry="18" fill="white" opacity="0.75" />
    <ellipse cx="200" cy="100" rx="45" ry="18" fill="white" opacity="0.6" />
    <ellipse cx="240" cy="90" rx="35" ry="16" fill="white" opacity="0.6" />

    {/* Distant hills */}
    <ellipse cx="100" cy="280" rx="200" ry="80" fill="#4ade80" opacity="0.35" />
    <ellipse cx="380" cy="290" rx="180" ry="70" fill="#22c55e" opacity="0.3" />

    {/* Field ground */}
    <rect y="270" width="480" height="250" fill="url(#field)" />

    {/* Soil rows */}
    {[300, 330, 360, 390, 420, 450, 480].map((y, i) => (
      <rect key={i} y={y} width="480" height="12" fill="#92400e" opacity={0.12 + i * 0.03} />
    ))}

    {/* Wheat stalks — left cluster */}
    {[40, 65, 90, 115, 140].map((x, i) => (
      <g key={i} transform={`translate(${x}, 200)`}>
        <line x1="0" y1="80" x2="0" y2="0" stroke="#a16207" strokeWidth="2" />
        <line x1="0" y1="40" x2="-12" y2="20" stroke="#a16207" strokeWidth="1.5" />
        <line x1="0" y1="55" x2="12" y2="35" stroke="#a16207" strokeWidth="1.5" />
        {/* Wheat head */}
        <ellipse cx="0" cy="-5" rx="5" ry="14" fill="#d97706" opacity="0.9" />
        <ellipse cx="-8" cy="5" rx="4" ry="10" fill="#b45309" opacity="0.7" />
        <ellipse cx="8" cy="3" rx="4" ry="10" fill="#b45309" opacity="0.7" />
      </g>
    ))}

    {/* Wheat stalks — right cluster */}
    {[320, 345, 370, 395, 420, 445].map((x, i) => (
      <g key={i} transform={`translate(${x}, 185)`}>
        <line x1="0" y1="95" x2="0" y2="0" stroke="#a16207" strokeWidth="2" />
        <line x1="0" y1="45" x2="-10" y2="25" stroke="#a16207" strokeWidth="1.5" />
        <line x1="0" y1="60" x2="10" y2="40" stroke="#a16207" strokeWidth="1.5" />
        <ellipse cx="0" cy="-5" rx="5" ry="13" fill="#d97706" opacity="0.9" />
        <ellipse cx="-7" cy="4" rx="4" ry="9" fill="#b45309" opacity="0.7" />
        <ellipse cx="7" cy="3" rx="4" ry="9" fill="#b45309" opacity="0.7" />
      </g>
    ))}

    {/* Green crops mid-field */}
    {[170, 200, 230, 260, 290].map((x, i) => (
      <g key={i} transform={`translate(${x}, 230)`}>
        <line x1="0" y1="60" x2="0" y2="0" stroke="#15803d" strokeWidth="2.5" />
        <path d={`M0,20 Q-20,5 -25,-10`} stroke="#16a34a" strokeWidth="2" fill="none" />
        <path d={`M0,35 Q20,20 22,5`} stroke="#16a34a" strokeWidth="2" fill="none" />
        <path d={`M0,10 Q-15,0 -18,-12`} stroke="#15803d" strokeWidth="1.5" fill="none" />
      </g>
    ))}

    {/* Birds */}
    <path d="M150,50 Q155,44 160,50" stroke="#374151" strokeWidth="1.5" fill="none" />
    <path d="M165,44 Q170,38 175,44" stroke="#374151" strokeWidth="1.5" fill="none" />
    <path d="M220,65 Q225,59 230,65" stroke="#374151" strokeWidth="1.5" fill="none" />

    {/* Tractor silhouette */}
    <g transform="translate(195, 310)" opacity="0.7">
      <rect x="10" y="15" width="50" height="28" rx="3" fill="#1c1409" />
      <rect x="0" y="25" width="25" height="20" rx="2" fill="#374151" />
      <circle cx="15" cy="45" r="12" fill="#111827" />
      <circle cx="15" cy="45" r="6" fill="#374151" />
      <circle cx="52" cy="45" r="9" fill="#111827" />
      <circle cx="52" cy="45" r="4" fill="#374151" />
      <rect x="18" y="10" width="22" height="15" rx="2" fill="#1d4ed8" opacity="0.8" />
    </g>

    {/* Farmer figure */}
    <g transform="translate(290, 295)" opacity="0.85">
      {/* Body */}
      <rect x="8" y="18" width="16" height="24" rx="3" fill="#d97706" />
      {/* Head */}
      <circle cx="16" cy="12" r="9" fill="#92400e" />
      {/* Hat — pagdi */}
      <ellipse cx="16" cy="6" rx="13" ry="5" fill="#dc2626" />
      <rect x="8" y="2" width="16" height="6" rx="2" fill="#dc2626" />
      {/* Legs */}
      <rect x="8" y="40" width="7" height="16" rx="2" fill="#1e40af" />
      <rect x="17" y="40" width="7" height="16" rx="2" fill="#1e40af" />
      {/* Arms */}
      <rect x="0" y="20" width="8" height="4" rx="2" fill="#92400e" />
      <rect x="24" y="20" width="8" height="4" rx="2" fill="#92400e" />
    </g>
  </svg>
);

const Login = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || t("auth.loginFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: "#faf7f2" }}>

      {/* ── LEFT PANEL — Khet scene (hidden on mobile) ── */}
      <div
        className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden flex-col"
        style={{ background: "linear-gradient(160deg, #052e16 0%, #0e1a08 40%, #1a3a0a 100%)" }}
      >
        {/* Field illustration fills the panel */}
        <div className="absolute inset-0">
          <FieldIllustration />
        </div>

        {/* Overlay gradient for text readability */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(5,46,22,0.92) 0%, rgba(5,46,22,0.4) 50%, transparent 100%)" }}
        />

        {/* Bottom text overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-4"
            style={{ background: "rgba(39,188,50,0.2)", border: "1px solid rgba(39,188,50,0.35)", fontSize: "0.75rem", fontWeight: 700, color: "#4fd458" }}
          >
            🌾 KhetSetu — Kisan ka Digital Saathi
          </div>
          <h2
            className="font-display font-extrabold text-white leading-tight mb-3"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Apni zameen ko samjho,<br />
            <span style={{ color: "#fbbf24" }}>apni fasal badhaao</span>
          </h2>
          <p style={{ fontSize: "1rem", color: "rgba(245,232,200,0.7)", lineHeight: 1.65 }}>
            AI se mitti jaanch, fasal salah, mausam, mandi bhav — sab ek jagah par
          </p>

          {/* Social proof */}
          <div className="flex items-center gap-4 mt-6">
            <div className="flex -space-x-2">
              {["🧑‍🌾", "👩‍🌾", "🧑‍🌾", "👨‍🌾"].map((e, i) => (
                <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2"
                  style={{ borderColor: "#052e16", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}>
                  {e}
                </div>
              ))}
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(245,232,200,0.7)" }}>
              <strong style={{ color: "#fbbf24" }}>12,000+</strong> kisan already join kar chuke hain
            </p>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — Login form ── */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold"
              style={{ background: "linear-gradient(135deg,#d9a03d,#875212)", fontSize: "1.1rem" }}
            >
              🌾
            </div>
            <span className="font-display font-bold text-lg" style={{ color: "#1c1409" }}>KhetSetu</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-[420px] animate-slide-up-fade">

            {/* Mobile — field scene banner */}
            <div
              className="lg:hidden rounded-2xl overflow-hidden mb-8 h-36 relative"
              style={{ background: "linear-gradient(135deg,#052e16,#0e1a08)" }}
            >
              <div className="absolute inset-0 opacity-60">
                <FieldIllustration />
              </div>
              <div className="absolute inset-0 flex items-end p-4"
                style={{ background: "linear-gradient(to top, rgba(5,46,22,0.9) 0%, transparent 60%)" }}>
                <p className="font-display font-bold text-white text-lg">
                  Kisan ka <span style={{ color: "#fbbf24" }}>Digital Saathi</span>
                </p>
              </div>
            </div>

            {/* Greeting */}
            <div className="mb-8">
              <h1 className="font-display font-extrabold" style={{ fontSize: "2rem", color: "#1c1409", letterSpacing: "-0.025em" }}>
                Wapas aaoge! 🙏
              </h1>
              <p className="mt-1.5" style={{ fontSize: "1rem", color: "rgba(107,82,48,0.7)" }}>
                {t("auth.loginSubtitle")}
              </p>
            </div>

            {error && (
              <div
                className="mb-5 rounded-xl px-4 py-3 text-sm font-medium flex items-start gap-2.5"
                style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.25)", color: "#be123c" }}
              >
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#6b5230" }}>
                  {t("auth.email")}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="aap@example.com"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-semibold" style={{ color: "#6b5230" }}>
                    {t("auth.password")}
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold hover:underline"
                    style={{ color: "#27bc32" }}
                  >
                    {t("auth.forgotPassword")}
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                    style={{ color: "rgba(107,82,48,0.5)" }}
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary py-4 text-base mt-2"
                style={{ justifyContent: "center" }}
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("auth.loggingIn")}
                  </span>
                ) : (
                  <>{t("auth.loginBtn")} <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px" style={{ background: "rgba(200,134,30,0.2)" }} />
              <span className="text-xs font-medium" style={{ color: "rgba(107,82,48,0.5)" }}>ya phir</span>
              <div className="flex-1 h-px" style={{ background: "rgba(200,134,30,0.2)" }} />
            </div>

            <p className="text-center text-sm" style={{ color: "rgba(107,82,48,0.65)" }}>
              {t("auth.noAccount")}{" "}
              <Link
                to="/register"
                className="font-bold hover:underline"
                style={{ color: "#27bc32" }}
              >
                {t("auth.createAccount")}
              </Link>
            </p>

            {/* Trust chips */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {["🆓 Bilkul Free", "🔒 Surakshit", "🗣 9 Bhasha"].map((chip, i) => (
                <span
                  key={i}
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(200,134,30,0.1)", color: "#875212", border: "1px solid rgba(200,134,30,0.2)" }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
