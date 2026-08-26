import React, { useState } from "react";
import {
  User,
  Lock,
  Phone,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ShieldCheck,
  ChevronRight,
  UserPlus,
  LogIn
} from "lucide-react";
import { UserProfile } from "../types";
import { Translations } from "../i18n";
import { MVPNLogo } from "./MVPNLogo";

interface AuthGateProps {
  onLoginSuccess: (user: UserProfile) => void;
  t: Translations;
  lang: string;
  theme?: "light" | "dark";
  onOpenAdminDirectly?: () => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  onLoginSuccess,
  t,
  lang,
  theme = "light",
  onOpenAdminDirectly
}) => {
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [phoneOrUsername, setPhoneOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isDark = theme === "dark";

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsLoading(false);
      const isAwat = phoneOrUsername.includes("09143827266") || phoneOrUsername.toLowerCase().includes("awat");
      
      // Check if user already exists in local stored accounts
      let hasActiveSub = isAwat;
      let planName = isAwat ? "حساب VIP نامحدود ۶۰ گیگابایت (rexlink.ir)" : "بدون اشتراک فعال (نیاز به خرید طرح)";
      let totalGb = isAwat ? 60 : 0;
      let days = isAwat ? 30 : 0;

      try {
        const saved = localStorage.getItem("rexvpn_user_session");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.phone === phoneOrUsername || parsed.username === phoneOrUsername) {
            hasActiveSub = parsed.hasActiveSubscription ?? isAwat;
            planName = parsed.planName || planName;
            totalGb = parsed.totalTrafficGb || totalGb;
            days = parsed.daysRemaining || days;
          }
        }
      } catch (e) {}

      const userProfile: UserProfile = {
        id: `rex_${Date.now()}`,
        isLoggedIn: true,
        username: isAwat ? "Awat VIP" : phoneOrUsername || "RexUser",
        phone: isAwat ? "09143827266" : phoneOrUsername,
        email: isAwat ? "Info.Awat@gmail.com" : `${phoneOrUsername}@rexlink.ir`,
        planName,
        totalTrafficGb: totalGb,
        usedTrafficMb: isAwat ? 450 : 0,
        expireDate: isAwat ? "1405/08/30" : "بدون اشتراک",
        daysRemaining: days,
        subscriptionUrl: `https://rexlink.ir/sub/rex_${phoneOrUsername || "09143827266"}`,
        token: `rex_jwt_${Date.now()}`,
        status: hasActiveSub ? "ACTIVE" : "EXPIRED",
        hasActiveSubscription: hasActiveSub,
        serverAccessTier: isAwat ? "VIP" : "FREE",
        isAdmin: isAwat,
        role: isAwat ? "ADMIN" : "USER"
      };

      localStorage.setItem("rexvpn_user_session", JSON.stringify(userProfile));
      onLoginSuccess(userProfile);
    }, 600);
  };

  // Registration handler for new users
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password && confirmPassword && password !== confirmPassword) {
      setErrorMsg("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    if (!phoneOrUsername.trim()) {
      setErrorMsg("لطفاً شماره موبایل یا نام کاربری را وارد کنید.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsLoading(false);
      // Newly registered user starts without active plan -> must purchase from Shop
      const userProfile: UserProfile = {
        id: `rex_${Date.now()}`,
        isLoggedIn: true,
        username: phoneOrUsername,
        phone: phoneOrUsername,
        email: email || `${phoneOrUsername}@rexlink.ir`,
        planName: "بدون اشتراک فعال (نیاز به خرید طرح)",
        totalTrafficGb: 0,
        usedTrafficMb: 0,
        expireDate: "منقضی شده (خرید اشتراک لازم است)",
        daysRemaining: 0,
        subscriptionUrl: `https://rexlink.ir/sub/rex_${phoneOrUsername}`,
        token: `rex_jwt_${Date.now()}`,
        status: "EXPIRED",
        hasActiveSubscription: false,
        serverAccessTier: "FREE",
        isAdmin: false,
        role: "USER"
      };

      localStorage.setItem("rexvpn_user_session", JSON.stringify(userProfile));
      onLoginSuccess(userProfile);
    }, 600);
  };

  // Quick Demo Logins
  const fillQuickVipUser = () => {
    setPhoneOrUsername("09143827266");
    setPassword("123456");
    setAuthMode("login");
  };

  const fillQuickNewUser = () => {
    const randomUser = "0912" + Math.floor(1000000 + Math.random() * 9000000);
    setPhoneOrUsername(randomUser);
    setEmail(`user_${randomUser}@rexlink.ir`);
    setPassword("123456");
    setConfirmPassword("123456");
    setAuthMode("register");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto select-none font-sans bg-black/60 backdrop-blur-md">
      {/* Background radial highlights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div
        className={`w-full max-w-md rounded-[32px] p-6 sm:p-8 shadow-2xl relative z-10 space-y-6 transition-all ${
          isDark
            ? "bg-[#141024] border border-purple-900/60 text-[#F3F0FF]"
            : "bg-[#FFFFFF] border border-purple-100 text-[#1E1B4B] shadow-[0_20px_50px_rgba(124,58,237,0.15)]"
        }`}
      >
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] flex items-center justify-center shadow-lg shadow-purple-600/30">
              <MVPNLogo className="w-9 h-9" />
            </div>
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>سیستم احراز هویت REX VPN</span>
          </div>

          <h1 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
            {authMode === "login" ? "ورود به حساب کاربری" : "ثبت‌نام اکانت جدید"}
          </h1>
          <p className={`text-xs leading-relaxed px-2 ${isDark ? "text-purple-300/80" : "text-[#6B7280]"}`}>
            {authMode === "login"
              ? "برای دسترسی به سرورها و مدیریت اشتراک، لطفاً نام کاربری و رمز عبور خود را وارد کنید."
              : "حساب کاربری جدید خود را ایجاد کنید و سپس از بخش فروشگاه طرح مورد نظر خود را فعال نمایید."}
          </p>
        </div>

        {/* Tab Switcher: Login vs Register */}
        <div className={`p-1 rounded-2xl flex gap-1 ${isDark ? "bg-[#1E1933] border border-purple-900/50" : "bg-[#F3F0FA] border border-purple-100"}`}>
          <button
            id="auth-tab-login"
            onClick={() => {
              setAuthMode("login");
              setErrorMsg(null);
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${
              authMode === "login"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark ? "text-purple-300/70 hover:text-white" : "text-[#6B7280] hover:text-[#1E1B4B]"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>ورود به حساب</span>
          </button>
          
          <button
            id="auth-tab-register"
            onClick={() => {
              setAuthMode("register");
              setErrorMsg(null);
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${
              authMode === "register"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark ? "text-purple-300/70 hover:text-white" : "text-[#6B7280] hover:text-[#1E1B4B]"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>ثبت‌نام کاربر جدید</span>
          </button>
        </div>

        {/* Error Feedback */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {authMode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={`block text-xs font-bold mb-1.5 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                نام کاربری یا شماره موبایل
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-purple-400 absolute left-3 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-username-input"
                  type="text"
                  placeholder="09143827266 یا نام کاربری"
                  value={phoneOrUsername}
                  onChange={(e) => setPhoneOrUsername(e.target.value)}
                  required
                  className={`w-full rounded-2xl pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-3 text-xs focus:outline-none focus:border-purple-500 transition ${
                    isDark
                      ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                      : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-xs font-bold mb-1.5 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                رمز عبور
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-purple-400 absolute left-3 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`w-full rounded-2xl pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-3 text-xs focus:outline-none focus:border-purple-500 transition ${
                    isDark
                      ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                      : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6366F1] hover:opacity-95 text-white text-xs font-black shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.98]"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>ورود به برنامه</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </>
              )}
            </button>
          </form>
        )}

        {/* REGISTER FORM */}
        {authMode === "register" && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className={`block text-xs font-bold mb-1 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                شماره موبایل یا نام کاربری
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-purple-400 absolute left-3 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="register-phone-input"
                  type="text"
                  placeholder="09121234567 یا username"
                  value={phoneOrUsername}
                  onChange={(e) => setPhoneOrUsername(e.target.value)}
                  required
                  className={`w-full rounded-2xl pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-2.5 text-xs focus:outline-none focus:border-purple-500 transition ${
                    isDark
                      ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                      : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-xs font-bold mb-1 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                ایمیل (اختیاری)
              </label>
              <input
                id="register-email-input"
                type="email"
                placeholder="user@rexlink.ir"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-500 transition ${
                  isDark
                    ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                    : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                }`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={`block text-xs font-bold mb-1 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                  رمز عبور
                </label>
                <input
                  id="register-password-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`w-full rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-500 transition ${
                    isDark
                      ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                      : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
              <div>
                <label className={`block text-xs font-bold mb-1 ${isDark ? "text-purple-200" : "text-slate-700"}`}>
                  تکرار رمز عبور
                </label>
                <input
                  id="register-confirm-password-input"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`w-full rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-500 transition ${
                    isDark
                      ? "bg-[#1C1630] border border-purple-900/60 text-white placeholder-purple-400/40"
                      : "bg-[#FAF9FD] border border-purple-200/80 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
            </div>

            <div className={`p-3 rounded-2xl text-[11px] flex items-center gap-2 font-medium ${
              isDark ? "bg-[#251F3D] border border-purple-900/50 text-purple-200" : "bg-purple-50 border border-purple-100 text-[#5B21B6]"
            }`}>
              <ShoppingBag className="w-4 h-4 text-[#8B5CF6] shrink-0" />
              <span>پس از ثبت‌نام، با خرید اشتراک از بخش فروشگاه می‌توانید به سرورها متصل شوید.</span>
            </div>

            <button
              id="register-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-black shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.98]"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>ایجاد حساب و ورود به برنامه</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Quick Demo Helper Options */}
        <div className={`pt-3 border-t space-y-2 ${isDark ? "border-purple-900/40" : "border-purple-100"}`}>
          <div className={`text-[11px] text-center font-medium ${isDark ? "text-purple-300/70" : "text-slate-500"}`}>
            تست سریع و بررسی جریان کاربری:
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillQuickVipUser}
              className={`p-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isDark
                  ? "bg-[#251F3D] border-purple-800/40 text-purple-200 hover:bg-[#322A50]"
                  : "bg-purple-50 border-purple-200 text-[#7C3AED] hover:bg-purple-100"
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>ورود با اکانت VIP</span>
            </button>
            
            <button
              type="button"
              onClick={fillQuickNewUser}
              className={`p-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isDark
                  ? "bg-[#251F3D] border-purple-800/40 text-emerald-300 hover:bg-[#322A50]"
                  : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>ثبت‌نام کاربر جدید</span>
            </button>
          </div>

          {onOpenAdminDirectly && (
            <button
              type="button"
              onClick={onOpenAdminDirectly}
              className={`w-full p-2 text-center text-xs transition flex items-center justify-center gap-1 cursor-pointer ${
                isDark ? "text-purple-400 hover:text-purple-200" : "text-purple-600 hover:text-purple-900"
              }`}
            >
              <span>ورود به پنل مدیریت لاراول (RexAdmin)</span>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
