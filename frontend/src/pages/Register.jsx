import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

/* Season-based crop illustration — right panel */
const CropIllustration = () => (
  <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <defs>
      <linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0369a1" />
        <stop offset="40%" stopColor="#7dd3fc" />
        <stop offset="100%" stopColor="#fef3c7" />
      </linearGradient>
      <linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#15803d" />
        <stop offset="100%" stopColor="#052e16" />
      </linearGradient>
      <radialGradient id="sun2" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Sky */}
    <rect width="480" height="320" fill="url(#sk2)" />
    {/* Sun glow */}
    <circle cx="420" cy="70" r="55" fill="url(#sun2)" />
    <circle cx="420" cy="70" r="28" fill="#fef08a" />
    {/* Clouds */}
    <ellipse cx="60" cy="80" rx="55" ry="20" fill="white" opacity="0.8" />
    <ellipse cx="95" cy="68" rx="40" ry="17" fill="white" opacity="0.8" />
    <ellipse cx="210" cy="110" rx="50" ry="20" fill="white" opacity="0.65" />
    <ellipse cx="255" cy="98" rx="38" ry="16" fill="white" opacity="0.65" />
    {/* Rolling hills */}
    <ellipse cx="120" cy="295" rx="250" ry="90" fill="#22c55e" opacity="0.4" />
    <ellipse cx="400" cy="305" rx="200" ry="75" fill="#16a34a" opacity="0.35" />
    {/* Ground */}
    <rect y="280" width="480" height="280" fill="url(#gnd)" />
    {/* Soil rows */}
    {[300, 325, 350, 375, 400, 425, 455, 490].map((y, i) => (
      <rect key={i} y={y} width="480" height="14" fill="#451a03" opacity={0.1 + i * 0.025} />
    ))}

    {/* Rice paddy / Sugarcane tall left */}
    {[15, 38, 60, 82, 105].map((x, i) => (
      <g key={i} transform={`translate(${x},130)`}>
        <line x1="0" y1="155" x2="0" y2="0" stroke="#15803d" strokeWidth="3" />
        <path d={`M0,30 Q-22,15 -26,0`} stroke="#16a34a" strokeWidth="2.5" fill="none" />
        <path d={`M0,55 Q24,40 26,22`} stroke="#16a34a" strokeWidth="2.5" fill="none" />
        <path d={`M0,80 Q-20,65 -22,48`} stroke="#15803d" strokeWidth="2" fill="none" />
        <path d={`M0,100 Q22,85 24,70`} stroke="#15803d" strokeWidth="2" fill="none" />
        {/* Sugarcane top tuft */}
        <path d={`M0,0 Q-8,-18 -5,-30`} stroke="#22c55e" strokeWidth="1.5" fill="none" />
        <path d={`M0,0 Q8,-18 5,-30`} stroke="#22c55e" strokeWidth="1.5" fill="none" />
        <path d={`M0,0 Q-3,-22 0,-35`} stroke="#22c55e" strokeWidth="2" fill="none" />
      </g>
    ))}

    {/* Wheat field centre */}
    {[165, 192, 219, 246, 273, 300].map((x, i) => (
      <g key={i} transform={`translate(${x},195)`}>
        <line x1="0" y1="90" x2="0" y2="0" stroke="#a16207" strokeWidth="2" />
        <line x1="0" y1="45" x2="-12" y2="25" stroke="#a16207" strokeWidth="1.5" />
        <line x1="0" y1="60" x2="12" y2="42" stroke="#a16207" strokeWidth="1.5" />
        <ellipse cx="0" cy="-6" rx="5" ry="14" fill="#d97706" opacity="0.95" />
        <ellipse cx="-9" cy="5" rx="4" ry="10" fill="#b45309" opacity="0.75" />
        <ellipse cx="9" cy="4" rx="4" ry="10" fill="#b45309" opacity="0.75" />
      </g>
    ))}

    {/* Tall sunflowers right */}
    {[340, 368, 396, 424, 452].map((x, i) => (
      <g key={i} transform={`translate(${x},150)`}>
        <line x1="0" y1="140" x2="0" y2="0" stroke="#4d7c0f" strokeWidth="2.5" />
        <path d={`M0,55 Q-18,40 -20,25`} stroke="#65a30d" strokeWidth="2" fill="none" />
        <path d={`M0,75 Q18,60 19,45`} stroke="#65a30d" strokeWidth="2" fill="none" />
        {/* Sunflower head */}
        <circle cx="0" cy="-5" r="16" fill="#fbbf24" />
        <circle cx="0" cy="-5" r="8" fill="#92400e" />
        {/* Petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, j) => (
          <ellipse key={j} cx={Math.cos(deg * Math.PI / 180) * 18} cy={-5 + Math.sin(deg * Math.PI / 180) * 18}
            rx="5" ry="8" fill="#fcd34d" opacity="0.9"
            transform={`rotate(${deg} ${Math.cos(deg * Math.PI / 180) * 18} ${-5 + Math.sin(deg * Math.PI / 180) * 18})`} />
        ))}
      </g>
    ))}

    {/* Birds */}
    <path d="M130,55 Q135,49 140,55" stroke="#1e3a5f" strokeWidth="1.5" fill="none" />
    <path d="M148,48 Q153,42 158,48" stroke="#1e3a5f" strokeWidth="1.5" fill="none" />
    <path d="M280,75 Q285,69 290,75" stroke="#1e3a5f" strokeWidth="1.5" fill="none" />

    {/* Farmer with watering can */}
    <g transform="translate(220,295)" opacity="0.9">
      <circle cx="14" cy="10" r="9" fill="#78350f" />
      <ellipse cx="14" cy="5" rx="13" ry="4.5" fill="#16a34a" />
      <rect x="9" y="4" width="10" height="4" rx="1" fill="#16a34a" />
      <rect x="6" y="18" width="16" height="22" rx="3" fill="#f97316" />
      <rect x="3" y="38" width="7" height="15" rx="2" fill="#1e40af" />
      <rect x="12" y="38" width="7" height="15" rx="2" fill="#1e40af" />
      <rect x="-8" y="20" width="14" height="4" rx="2" fill="#78350f" />
      <rect x="22" y="20" width="8" height="4" rx="2" fill="#78350f" />
      {/* Watering can */}
      <rect x="28" y="18" width="18" height="12" rx="2" fill="#64748b" />
      <path d="M46 22 Q52 20 55 26" stroke="#64748b" strokeWidth="2" fill="none" />
      {/* Water drops */}
      <ellipse cx="54" cy="32" rx="1.5" ry="2.5" fill="#7dd3fc" opacity="0.9" />
      <ellipse cx="57" cy="36" rx="1.5" ry="2.5" fill="#7dd3fc" opacity="0.7" />
      <ellipse cx="51" cy="35" rx="1.5" ry="2.5" fill="#7dd3fc" opacity="0.8" />
    </g>

    {/* Small village huts in distance */}
    <g transform="translate(30,240)" opacity="0.5">
      <rect x="0" y="20" width="35" height="25" fill="#92400e" />
      <polygon points="17,0 -5,20 40,20" fill="#b45309" />
      <rect x="12" y="30" width="10" height="15" fill="#451a03" />
    </g>
    <g transform="translate(395,245)" opacity="0.45">
      <rect x="0" y="18" width="30" height="22" fill="#78350f" />
      <polygon points="15,0 -4,18 34,18" fill="#92400e" />
      <rect x="10" y="26" width="9" height="14" fill="#451a03" />
    </g>
  </svg>
);

const BENEFITS = [
  "Mitti ka AI se poora jaanch",
  "Mausam aur fasal salah",
  "Mandi bhav aur profit hisaab",
  "Kisi bhi bhasha mein use karo",
];

const Register = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || t("auth.registerFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: "#faf7f2" }}>

      {/* ── LEFT PANEL — Form ── */}
      <div className="flex-1 flex flex-col order-2 lg:order-1">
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

        <div className="flex-1 flex items-center justify-center px-6 py-6">
          <div className="w-full max-w-[420px] animate-slide-up-fade">

            {/* Mobile crop banner */}
            <div
              className="lg:hidden rounded-2xl overflow-hidden mb-7 h-32 relative"
              style={{ background: "linear-gradient(135deg,#0369a1,#052e16)" }}
            >
              <div className="absolute inset-0 opacity-60">
                <CropIllustration />
              </div>
              <div className="absolute inset-0 flex items-end p-4"
                style={{ background: "linear-gradient(to top, rgba(5,46,22,0.88) 0%, transparent 55%)" }}>
                <p className="font-display font-bold text-white text-lg">
                  Kheti ka naya <span style={{ color: "#fbbf24" }}>zamana</span>
                </p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h1 className="font-display font-extrabold" style={{ fontSize: "2rem", color: "#1c1409", letterSpacing: "-0.025em" }}>
                Apna khet register karo 🌱
              </h1>
              <p className="mt-1.5" style={{ fontSize: "1rem", color: "rgba(107,82,48,0.7)" }}>
                {t("auth.registerSubtitle")}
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#6b5230" }}>
                  {t("auth.fullName")}
                </label>
                <input name="name" required value={form.name} onChange={handleChange}
                  className="input" placeholder="Ramesh Kumar" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#6b5230" }}>
                  {t("auth.email")}
                </label>
                <input type="email" name="email" required value={form.email} onChange={handleChange}
                  className="input" placeholder="aap@example.com" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#6b5230" }}>
                  {t("auth.phone")} <span className="font-normal opacity-60">(optional)</span>
                </label>
                <input name="phone" value={form.phone} onChange={handleChange}
                  className="input" placeholder="98765 43210" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#6b5230" }}>
                  {t("auth.password")}
                </label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} name="password" required
                    minLength={6} value={form.password} onChange={handleChange}
                    className="input pr-12" placeholder="Kam se kam 6 akshar" />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                    style={{ color: "rgba(107,82,48,0.5)" }}>
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={submitting}
                className="w-full btn-primary py-4 text-base mt-2"
                style={{ justifyContent: "center" }}>
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("auth.creatingAccount")}
                  </span>
                ) : (
                  <>{t("auth.registerBtn")} <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            <p className="text-center text-sm mt-5" style={{ color: "rgba(107,82,48,0.65)" }}>
              {t("auth.haveAccount")}{" "}
              <Link to="/login" className="font-bold hover:underline" style={{ color: "#27bc32" }}>
                {t("auth.loginLink")}
              </Link>
            </p>

            <p className="text-center text-xs mt-4" style={{ color: "rgba(107,82,48,0.4)" }}>
              Register karke aap hamare terms se sahmat hain · Bilkul Free
            </p>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — Crop illustration ── */}
      <div
        className="hidden lg:flex lg:w-[48%] xl:w-1/2 relative overflow-hidden flex-col order-1 lg:order-2"
        style={{ background: "linear-gradient(160deg,#0369a1 0%,#052e16 60%,#0e1a08 100%)" }}
      >
        <div className="absolute inset-0">
          <CropIllustration />
        </div>
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(5,46,22,0.92) 0%, rgba(5,46,22,0.35) 55%, transparent 100%)" }}
        />

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-4"
            style={{ background: "rgba(39,188,50,0.2)", border: "1px solid rgba(39,188,50,0.3)", fontSize: "0.75rem", fontWeight: 700, color: "#4fd458" }}
          >
            🌾 Join karein — Bilkul Free
          </div>
          <h2 className="font-display font-extrabold text-white leading-tight mb-5"
            style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)" }}>
            Ek kisan ka <span style={{ color: "#fbbf24" }}>poora toolkit</span><br />aapke haath mein
          </h2>

          {/* Benefits list */}
          <div className="space-y-2.5">
            {BENEFITS.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "rgba(39,188,50,0.25)", border: "1px solid rgba(39,188,50,0.4)" }}>
                  <CheckCircle2 size={12} style={{ color: "#4fd458" }} />
                </div>
                <span style={{ fontSize: "0.9rem", color: "rgba(245,232,200,0.8)" }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
