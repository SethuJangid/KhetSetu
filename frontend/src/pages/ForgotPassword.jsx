import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sprout, ArrowRight, MailCheck } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen gradient-hero bg-size-400 animate-rainbow-bg flex flex-col px-5">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 gradient-glow-green rounded-full blur-3xl pointer-events-none animate-float-slow opacity-60" />
      <div className="absolute top-60 right-10 w-96 h-96 gradient-glow-gold rounded-full blur-3xl pointer-events-none animate-float opacity-70" style={{ animationDelay: "1.5s" }} />
      <div className="absolute bottom-32 left-1/4 w-56 h-56 gradient-glow-blue rounded-full blur-3xl pointer-events-none animate-float-fast opacity-50" style={{ animationDelay: "0.8s" }} />

      <div className="flex justify-end pt-6">
        <LanguageSwitcher />
      </div>
      <div className="flex-1 flex items-center justify-center -mt-12">
        <div className="w-full max-w-md animate-slide-up-fade">
          <Link to="/" className="flex items-center gap-3 justify-center mb-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-white shadow-glow-green animate-bounce-soft">
              <Sprout size={24} />
            </div>
            <span className="font-display text-2xl font-bold text-ink">{t("app.name")}</span>
          </Link>

          <div className="card-p shadow-2xl">
            {sent ? (
              <div className="text-center py-6">
                <div className="w-20 h-20 rounded-full gradient-primary-soft text-forest-700 flex items-center justify-center mx-auto mb-6 shadow-lg animate-scale-in">
                  <MailCheck size={40} />
                </div>
                <h1 className="font-display text-3xl font-bold text-ink">{t("auth.checkEmailTitle")}</h1>
                <p className="text-lg text-ink/60 mt-3">{t("auth.checkEmailDesc", { email })}</p>
              </div>
            ) : (
              <>
                <h1 className="font-display text-3xl font-bold text-ink">{t("auth.forgotTitle")}</h1>
                <p className="text-base text-ink/60 mt-2">{t("auth.forgotSubtitle")}</p>
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label className="label">{t("auth.email")}</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input mt-2"
                      placeholder="you@example.com"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn-primary text-base py-4 mt-2"
                  >
                    {t("auth.sendReset")} <ArrowRight size={18} />
                  </button>
                </form>
              </>
            )}
          </div>

          <p className="text-base text-ink/65 text-center mt-8">
            <Link to="/login" className="text-forest-700 font-bold hover:underline hover:text-forest-600 transition-colors">
              {t("auth.backToLogin")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
