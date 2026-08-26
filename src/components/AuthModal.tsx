import React, { useState } from "react";
import {
  X,
  User,
  Phone,
  Lock,
  Mail,
  Gift,
  Link as LinkIcon,
  ShieldCheck,
  CheckCircle2,
  LogIn,
  UserPlus,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  RefreshCw,
  LogOut,
  Copy,
  Check,
  Zap,
  Globe
} from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { UserProfile } from "../types";
import { Translations } from "../i18n";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onLoginSuccess: (user: UserProfile) => void;
  onLogout: () => void;
  onSyncData: () => void;
  t: Translations;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout,
  onSyncData,
  t
}) => {
  const [authMode, setAuthMode] = useState<"login" | "register" | "subscription">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Form Fields
  const [loginIdentifier, setLoginIdentifier] = useState("09143827266");
  const [loginPassword, setLoginPassword] = useState("••••••••");

  const [regUsername, setRegUsername] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regReferral, setRegReferral] = useState("");
  const [regPlan, setRegPlan] = useState<"free" | "vip">("vip");

  const [subUrlInput, setSubUrlInput] = useState("");

  if (!isOpen) return null;

  // Handle Login with rexlink.ir
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      setStatusMessage({ type: "error", text: "لطفاً شماره موبایل یا نام کاربری را وارد کنید." });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    // Simulate authenticating against https://rexlink.ir/api/v1/auth/login
    setTimeout(() => {
      setIsLoading(false);
      const isAwat = loginIdentifier.includes("09143827266") || loginIdentifier.toLowerCase().includes("awat") || loginIdentifier.toLowerCase().includes("admin");
      const isVip = isAwat || loginIdentifier.includes("0914") || loginIdentifier.toLowerCase().includes("vip");
      
      const loggedInUser: UserProfile = {
        id: "rex_uid_" + Math.random().toString(36).substring(2, 9),
        username: isAwat ? "Awat VIP" : loginIdentifier.includes("09") ? `User_${loginIdentifier.slice(-4)}` : loginIdentifier,
        phone: isAwat ? "09143827266" : loginIdentifier.startsWith("09") ? loginIdentifier : "09143827266",
        email: isAwat ? "Info.Awat@gmail.com" : loginIdentifier.includes("@") ? loginIdentifier : `${loginIdentifier.replace(/[^a-zA-Z0-9]/g, "")}@rexlink.ir`,
        planName: isVip ? "پلن VIP نامحدود ۶۰ گیگابایت (rexlink.ir)" : "پلن استاندارد ۳۰ روزه",
        totalTrafficGb: isVip ? 60 : 30,
        usedTrafficMb: 450,
        expireDate: "1405/08/30 - 2026/11/20",
        daysRemaining: 45,
        subscriptionUrl: `https://rexlink.ir/sub/${Math.random().toString(36).substring(2, 12)}`,
        token: "rex_jwt_" + Math.random().toString(36).substring(2, 15),
        isLoggedIn: true,
        serverAccessTier: isVip ? "VIP" : "PRO",
        isAdmin: isAwat,
        role: isAwat ? "ADMIN" : "USER",
        createdAt: new Date().toISOString().split("T")[0]
      };

      onLoginSuccess(loggedInUser);
      setStatusMessage({ type: "success", text: t.loginSuccess });

      setTimeout(() => {
        setStatusMessage(null);
        onClose();
      }, 1000);
    }, 700);
  };

  // Handle Registration on rexlink.ir
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regPhone.trim() && !regUsername.trim()) {
      setStatusMessage({ type: "error", text: "لطفاً شماره موبایل و نام کاربری را وارد نمایید." });
      return;
    }
    if (regPassword && regConfirmPassword && regPassword !== regConfirmPassword) {
      setStatusMessage({ type: "error", text: "رمز عبور با تکرار آن مطابقت ندارد." });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    // Simulate registration with https://rexlink.ir/api/v1/auth/register
    setTimeout(() => {
      setIsLoading(false);
      const phoneClean = regPhone.trim() || "0914" + Math.floor(1000000 + Math.random() * 9000000);
      const userClean = regUsername.trim() || `Rex_${phoneClean.slice(-4)}`;

      const newUser: UserProfile = {
        id: "rex_new_" + Math.random().toString(36).substring(2, 9),
        username: userClean,
        phone: phoneClean,
        email: regEmail.trim() || `${userClean.toLowerCase()}@rexlink.ir`,
        planName: regPlan === "vip" ? "اشتراک هدیه خوش‌آمدگویی ۶۰GB (rexlink.ir)" : "اشتراک رایگان آزمایشی ۱۰GB",
        totalTrafficGb: regPlan === "vip" ? 60 : 10,
        usedTrafficMb: 0,
        expireDate: "1405/09/15 - 2026/12/05",
        daysRemaining: 60,
        subscriptionUrl: `https://rexlink.ir/sub/${Math.random().toString(36).substring(2, 12)}`,
        token: "rex_jwt_" + Math.random().toString(36).substring(2, 15),
        isLoggedIn: true,
        serverAccessTier: regPlan === "vip" ? "VIP" : "PRO",
        createdAt: new Date().toISOString().split("T")[0]
      };

      onLoginSuccess(newUser);
      setStatusMessage({ type: "success", text: t.registerSuccess });

      setTimeout(() => {
        setStatusMessage(null);
        onClose();
      }, 1100);
    }, 850);
  };

  // Handle Quick Subscribe Link Import
  const handleImportSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subUrlInput.trim()) {
      setStatusMessage({ type: "error", text: "لطفاً لینک سابسکرایب rexlink.ir یا توکن را وارد کنید." });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      const parsedToken = subUrlInput.replace("https://rexlink.ir/sub/", "").trim();
      const importedUser: UserProfile = {
        id: "rex_sub_" + Math.random().toString(36).substring(2, 9),
        username: `RexSub_${parsedToken.substring(0, 5)}`,
        phone: "09143827266",
        email: `sub_${parsedToken.substring(0, 5)}@rexlink.ir`,
        planName: "اشتراک فعال متصل به لینک هوشمند (rexlink.ir)",
        totalTrafficGb: 80,
        usedTrafficMb: 120,
        expireDate: "1405/10/01 - 2026/12/20",
        daysRemaining: 90,
        subscriptionUrl: subUrlInput.startsWith("http") ? subUrlInput : `https://rexlink.ir/sub/${subUrlInput}`,
        token: parsedToken || "token_auto",
        isLoggedIn: true,
        serverAccessTier: "VIP",
        createdAt: new Date().toISOString().split("T")[0]
      };

      onLoginSuccess(importedUser);
      setStatusMessage({ type: "success", text: "لینک سابسکرایب شناسایی شد و اطلاعات حساب بارگذاری گردید." });

      setTimeout(() => {
        setStatusMessage(null);
        onClose();
      }, 1000);
    }, 600);
  };

  const copySubLink = () => {
    navigator.clipboard.writeText(currentUser.subscriptionUrl || "https://rexlink.ir/sub/09143827266");
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const fillQuickDemo = (phone: string, planGb: number, tier: "VIP" | "PRO") => {
    setLoginIdentifier(phone);
    const demoUser: UserProfile = {
      id: "rex_demo_" + phone,
      username: `Awat_${phone.slice(-4)}`,
      phone: phone,
      email: `user_${phone.slice(-4)}@rexlink.ir`,
      planName: `حساب ${tier} اختصاصی ${planGb}GB (rexlink.ir)`,
      totalTrafficGb: planGb,
      usedTrafficMb: Math.floor(Math.random() * 800) + 200,
      expireDate: "1405/08/30 - 2026/11/20",
      daysRemaining: 45,
      subscriptionUrl: `https://rexlink.ir/sub/rex_${phone}`,
      token: "rex_token_" + phone,
      isLoggedIn: true,
      serverAccessTier: tier,
      createdAt: "2026-08-01"
    };
    onLoginSuccess(demoUser);
    setStatusMessage({ type: "success", text: `حساب ${phone} با موفقیت بارگذاری شد.` });
    setTimeout(() => {
      setStatusMessage(null);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 transition-all duration-300">
      <div className="w-full max-w-md bg-[#F4F3F9] sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[92vh] flex flex-col shadow-2xl border border-purple-100/80 overflow-y-auto animate-slide-up">
        {/* Top Handle for mobile */}
        <div className="w-14 h-1.5 bg-[#DDD6FE] rounded-full mx-auto mb-3 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F5F3FF] border border-[#EDE9FE] flex items-center justify-center shadow-inner p-1.5">
              <MVPNLogo className="w-full h-full" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg font-black text-[#1E1B4B] tracking-tight">
                  {t.rexlinkPortal}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDE9FE] text-[#7C3AED]">
                  rexlink.ir
                </span>
              </div>
              <p className="text-[11px] text-[#8E8A9F]">
                {t.rexlinkSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-purple-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Feedback Message */}
        {statusMessage && (
          <div
            className={`mb-4 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 border animate-fade-in ${
              statusMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* If user is ALREADY LOGGED IN, show detailed profile card & switch options */}
        {currentUser.isLoggedIn ? (
          <div className="space-y-4">
            {/* Active Profile Card */}
            <div className="bg-white rounded-[26px] p-5 border border-purple-100/90 shadow-[0_8px_24px_rgba(139,92,246,0.06)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#9333EA] to-[#6366F1]" />
              
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] text-white flex items-center justify-center font-black text-xl shadow-md">
                    {currentUser.username ? currentUser.username.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-[#1E1B4B]">
                        {currentUser.username || currentUser.phone}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700 border border-emerald-200">
                        {t.active}
                      </span>
                    </div>
                    <span className="text-xs text-[#8E8A9F] font-mono">
                      {currentUser.phone || "09143827266"}
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-xl text-[10px] font-black bg-purple-50 text-[#7C3AED] border border-purple-200">
                  {currentUser.serverAccessTier} VIP
                </span>
              </div>

              {/* Traffic details & Progress */}
              <div className="mt-4 pt-3 border-t border-purple-50">
                <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
                  <span className="text-[#8E8A9F]">{t.remainingTraffic}</span>
                  <span className="text-[#1E1B4B]">
                    <strong className="text-[#7C3AED] font-black">
                      {(currentUser.totalTrafficGb - currentUser.usedTrafficMb / 1024).toFixed(1)} GB
                    </strong>{" "}
                    / {currentUser.totalTrafficGb} GB
                  </span>
                </div>
                <div className="w-full h-2 bg-[#EDE9FE] rounded-full overflow-hidden">
                  <div
                    style={{
                      width: `${Math.min(100, (currentUser.usedTrafficMb / (currentUser.totalTrafficGb * 1024)) * 100 + 4)}%`
                    }}
                    className="h-full bg-gradient-to-r from-[#9333EA] to-[#6366F1] rounded-full transition-all duration-500"
                  />
                </div>
              </div>

              {/* Expiration & Plan */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-purple-50 text-xs">
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100/60">
                  <span className="text-[10px] text-[#8E8A9F] block mb-0.5">{t.expireDate}</span>
                  <span className="font-bold text-[#1E1B4B]">{currentUser.daysRemaining} {t.days}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100/60">
                  <span className="text-[10px] text-[#8E8A9F] block mb-0.5">{t.subscriptionStatus}</span>
                  <span className="font-bold text-emerald-600">rexlink.ir VIP</span>
                </div>
              </div>

              {/* Sub Link Box */}
              <div className="mt-4 p-3 rounded-2xl bg-[#F5F3FF] border border-purple-200/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 overflow-hidden">
                  <LinkIcon className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <span className="text-[11px] text-[#7C3AED] font-mono truncate">
                    {currentUser.subscriptionUrl || "https://rexlink.ir/sub/09143827266"}
                  </span>
                </div>
                <button
                  onClick={copySubLink}
                  className="px-2.5 py-1.5 rounded-xl bg-white text-[#7C3AED] border border-purple-200 text-xs font-bold flex items-center gap-1 hover:bg-purple-50 transition cursor-pointer shrink-0"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "کپی شد" : "کپی لینک"}</span>
                </button>
              </div>
            </div>

            {/* Actions: Sync from rexlink.ir & Switch Account */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setIsLoading(true);
                  setTimeout(() => {
                    setIsLoading(false);
                    onSyncData();
                    setStatusMessage({ type: "success", text: t.syncSuccess });
                    setTimeout(() => setStatusMessage(null), 2000);
                  }, 600);
                }}
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-white text-[#7C3AED] border border-purple-200 font-bold text-sm shadow-sm hover:bg-purple-50 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                <span>{t.syncData}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setAuthMode("login");
                    onLogout();
                  }}
                  className="py-3 rounded-2xl bg-white text-slate-700 border border-slate-200 font-bold text-xs hover:bg-slate-50 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-purple-600" />
                  <span>{t.switchAccount}</span>
                </button>

                <button
                  onClick={() => {
                    onLogout();
                    setStatusMessage({ type: "success", text: "از حساب کاربری خارج شدید." });
                    setTimeout(() => setStatusMessage(null), 1500);
                  }}
                  className="py-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 font-bold text-xs hover:bg-rose-100 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-2xl border border-purple-100 mb-4 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setStatusMessage(null);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  authMode === "login"
                    ? "bg-[#7C3AED] text-white shadow-sm"
                    : "text-[#8E8A9F] hover:text-[#1E1B4B]"
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.login}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setStatusMessage(null);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  authMode === "register"
                    ? "bg-[#7C3AED] text-white shadow-sm"
                    : "text-[#8E8A9F] hover:text-[#1E1B4B]"
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{t.register}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode("subscription");
                  setStatusMessage(null);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  authMode === "subscription"
                    ? "bg-[#7C3AED] text-white shadow-sm"
                    : "text-[#8E8A9F] hover:text-[#1E1B4B]"
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>لینک ساب</span>
              </button>
            </div>

            {/* TAB 1: LOGIN FORM */}
            {authMode === "login" && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-[#1E1B4B] block mb-1.5 px-1">
                    {t.phoneOrEmail}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8E8A9F] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="09143827266 یا نام کاربری"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      required
                      className="w-full bg-white rounded-2xl pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-3 text-sm text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED] shadow-sm transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1E1B4B] block mb-1.5 px-1">
                    {t.password}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8E8A9F] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                      className="w-full bg-white rounded-2xl pl-10 rtl:pl-10 rtl:pr-10 pr-10 py-3 text-sm text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED] shadow-sm transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 rtl:right-auto rtl:left-3.5 top-1/2 -translate-y-1/2 text-[#8E8A9F] hover:text-[#1E1B4B]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold text-sm shadow-[0_8px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_10px_24px_rgba(124,58,237,0.4)] hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>{t.loginBtn}</span>
                    </>
                  )}
                </button>

                {/* Quick Demo Logins */}
                <div className="pt-2 border-t border-purple-100/70">
                  <span className="text-[11px] font-bold text-[#8E8A9F] block mb-2 px-1">
                    حساب‌های تست سریع (Demo Accounts):
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => fillQuickDemo("09143827266", 60, "VIP")}
                      className="p-2 rounded-xl bg-white border border-purple-100 hover:border-[#7C3AED] text-left rtl:text-right transition cursor-pointer text-xs"
                    >
                      <span className="font-bold text-[#1E1B4B] block font-mono">09143827266</span>
                      <span className="text-[10px] text-[#7C3AED] font-semibold">VIP • 60 GB</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => fillQuickDemo("09121234567", 100, "VIP")}
                      className="p-2 rounded-xl bg-white border border-purple-100 hover:border-[#7C3AED] text-left rtl:text-right transition cursor-pointer text-xs"
                    >
                      <span className="font-bold text-[#1E1B4B] block font-mono">09121234567</span>
                      <span className="text-[10px] text-[#7C3AED] font-semibold">Unlimited • 100 GB</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* TAB 2: REGISTER FORM ON rexlink.ir */}
            {authMode === "register" && (
              <form onSubmit={handleRegister} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                      {t.username}
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="awat_pro"
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        required
                        className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                      {t.phoneNumber}
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="0914..."
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        required
                        className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                    {t.email}
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="user@rexlink.ir"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                      {t.password}
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        required
                        className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                      {t.confirmPassword}
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        required
                        className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1E1B4B] block mb-1 px-1">
                    {t.referralCode}
                  </label>
                  <div className="relative">
                    <Gift className="w-3.5 h-3.5 text-[#8E8A9F] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="REX_GIFT_2026"
                      value={regReferral}
                      onChange={(e) => setRegReferral(e.target.value)}
                      className="w-full bg-white rounded-xl pl-8 rtl:pl-3 rtl:pr-8 pr-3 py-2 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>

                {/* Plan Option */}
                <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                    <span className="text-xs font-bold text-[#1E1B4B]">
                      ترافیک رایگان اولیه: ۶۰ گیگابایت
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#7C3AED] text-white">
                    هدیه ثبت‌نام
                  </span>
                </div>

                {/* Submit Register Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold text-sm shadow-[0_8px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_10px_24px_rgba(124,58,237,0.4)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>{t.registerBtn}</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* TAB 3: IMPORT SUBSCRIPTION LINK */}
            {authMode === "subscription" && (
              <form onSubmit={handleImportSubscription} className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200/80 text-xs text-[#1E1B4B]">
                  <p className="font-bold mb-1">اتصال مستقیم با لینک اشتراک rexlink.ir</p>
                  <p className="text-[#8E8A9F] text-[11px]">
                    لینک سابسکرایب اختصاصی دریافت شده از ربات یا پنل کاربری را اینجا وارد کنید تا تمام کانفیگ‌ها و حجم باقیمانده بارگذاری شوند.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1E1B4B] block mb-1.5 px-1">
                    {t.subUrlOrToken}
                  </label>
                  <div className="relative">
                    <LinkIcon className="w-4 h-4 text-[#8E8A9F] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="https://rexlink.ir/sub/x98b72..."
                      value={subUrlInput}
                      onChange={(e) => setSubUrlInput(e.target.value)}
                      required
                      className="w-full bg-white rounded-2xl pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-3 text-xs font-mono text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED] shadow-sm transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold text-sm shadow-[0_8px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_10px_24px_rgba(124,58,237,0.4)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>{t.fetchSubBtn}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
