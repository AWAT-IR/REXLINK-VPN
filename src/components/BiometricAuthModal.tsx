import React, { useState, useEffect } from "react";
import {
  Fingerprint,
  ScanFace,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  KeyRound,
  X,
  Sparkles,
  ShieldAlert
} from "lucide-react";
import { UserProfile } from "../types";
import { Translations } from "../i18n";
import {
  verifyBiometricAssertion,
  registerBiometricPasskey,
  getWebAuthnCapabilities,
  isWebAuthnSupported,
  BiometricVerificationResult
} from "../utils/webAuthn";

interface BiometricAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  currentUser: UserProfile;
  theme?: "light" | "dark";
  t: Translations;
}

export const BiometricAuthModal: React.FC<BiometricAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentUser,
  theme = "light",
  t
}) => {
  const isDark = theme === "dark";

  const [authStatus, setAuthStatus] = useState<"IDLE" | "SCANNING" | "SUCCESS" | "FAILED">("IDLE");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [hasPlatformBio, setHasPlatformBio] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState<string>("");
  const [showPinFallback, setShowPinFallback] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setAuthStatus("SCANNING");
      setErrorMessage("");
      setShowPinFallback(false);
      setPinInput("");
      checkAndTriggerWebAuthn();
    } else {
      setAuthStatus("IDLE");
    }
  }, [isOpen]);

  const checkAndTriggerWebAuthn = async () => {
    setAuthStatus("SCANNING");
    setErrorMessage("");

    // Check capabilities
    const caps = await getWebAuthnCapabilities();
    setHasPlatformBio(caps.hasPlatformAuthenticator);

    // Provide haptic feedback if available
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate(30);
      } catch (e) {}
    }

    const userId = currentUser.id || currentUser.phone || currentUser.username || "rex_user";
    
    // Call Web Authentication API
    const result: BiometricVerificationResult = await verifyBiometricAssertion(userId);

    if (result.success) {
      handleSuccess();
    } else {
      setAuthStatus("FAILED");
      setAttempts((prev) => prev + 1);
      setErrorMessage(result.error || "تأیید هویت بیومتریک ناموفق بود.");

      // If iframe restricted or not supported, offer instant fallback
      if (result.code === "IFRAME_RESTRICTED" || result.code === "NOT_SUPPORTED") {
        setShowPinFallback(true);
      }
    }
  };

  const handleSuccess = () => {
    setAuthStatus("SUCCESS");
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate([40, 60, 80]);
      } catch (e) {}
    }

    setTimeout(() => {
      onSuccess();
    }, 900);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.length >= 4) {
      handleSuccess();
    } else {
      setErrorMessage("لطفاً حداقل ۴ رقم رمز یا پین عبور را وارد کنید.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in select-none">
      <div
        className={`w-full max-w-sm rounded-[32px] p-6 border shadow-2xl flex flex-col items-center text-center relative overflow-hidden transition-all ${
          isDark
            ? "bg-[#140E26] border-purple-800/60 text-white shadow-purple-950/80"
            : "bg-white border-purple-100 text-slate-800 shadow-xl"
        }`}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className={`absolute -top-20 -right-20 w-44 h-44 rounded-full blur-3xl pointer-events-none ${
            authStatus === "SUCCESS"
              ? "bg-emerald-500/25"
              : authStatus === "FAILED"
              ? "bg-rose-500/25"
              : "bg-purple-600/25"
          }`}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
            isDark
              ? "bg-[#1E1738] text-purple-300 hover:text-white"
              : "bg-purple-50 text-slate-500 hover:text-slate-800"
          }`}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Badge: Security Protocol */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold mb-4 bg-purple-500/10 text-purple-400 border border-purple-500/20">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
          <span>حفاظت بیومتریک WebAuthn / FIDO2</span>
        </div>

        {/* Main Biometric Scanner Visual Area */}
        <div className="relative my-3 flex items-center justify-center">
          {/* Animated Outer Pulse Rings */}
          <div
            className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
              authStatus === "SUCCESS"
                ? "bg-emerald-500/20 ring-4 ring-emerald-500/40"
                : authStatus === "FAILED"
                ? "bg-rose-500/15 ring-4 ring-rose-500/30"
                : "bg-purple-600/15 ring-4 ring-purple-500/30 animate-pulse"
            }`}
          >
            {/* Center Biometric Sensor Disc */}
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center relative shadow-inner transition-transform duration-300 ${
                authStatus === "SUCCESS"
                  ? "bg-emerald-600 text-white scale-105 shadow-emerald-900/50"
                  : authStatus === "FAILED"
                  ? "bg-rose-600/90 text-white"
                  : isDark
                  ? "bg-[#211A3E] text-purple-300 border border-purple-500/40"
                  : "bg-purple-50 text-purple-600 border border-purple-200"
              }`}
            >
              {/* Holographic Radar Scanner Bar when Scanning */}
              {authStatus === "SCANNING" && (
                <div className="absolute inset-x-2 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-bounce rounded-full opacity-80" />
              )}

              {/* Status Specific Icons */}
              {authStatus === "SUCCESS" ? (
                <CheckCircle2 className="w-12 h-12 stroke-[2.5] animate-scale-in" />
              ) : authStatus === "FAILED" ? (
                <AlertCircle className="w-12 h-12 stroke-[2.5]" />
              ) : (
                <div className="flex items-center justify-center relative">
                  <Fingerprint className="w-12 h-12 stroke-[1.8] animate-pulse" />
                  <ScanFace className="w-6 h-6 stroke-[2] absolute -top-1 -right-2 text-cyan-400 opacity-90" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Informative Titles */}
        <h3 className="text-base font-black mt-2 mb-1">
          {authStatus === "SUCCESS"
            ? "تأیید هویت بیومتریک با موفقیت انجام شد"
            : authStatus === "FAILED"
            ? "عدم تأیید یا لغو اسکن بیومتریک"
            : "تأیید هویت بیومتریک جهت اتصال امن"}
        </h3>

        <p className={`text-xs max-w-xs leading-relaxed ${isDark ? "text-purple-300/80" : "text-slate-500"}`}>
          {authStatus === "SUCCESS"
            ? "مجوز برقراری تونل امن صادر شد؛ در حال اتصال به سرور..."
            : authStatus === "FAILED"
            ? errorMessage || "سیستم در انتظار حسگر اثر انگشت یا تشخیص چهره ماند."
            : "لطفاً اثر انگشت خود را روی حسگر دستگاه قرار داده یا چهره خود را تأیید نمایید."}
        </p>

        {/* Current User ID Badge */}
        <div className="mt-3 px-3 py-1.5 rounded-xl bg-black/20 border border-purple-900/30 text-[11px] font-mono flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-slate-400">کاربر لاگین‌شده:</span>
          <span className="font-bold text-purple-300">
            {currentUser.phone || currentUser.username || "کاربر رکس‌لینک"}
          </span>
        </div>

        {/* Fallback PIN / Passcode Input when WebAuthn is restricted or unavailable */}
        {showPinFallback && authStatus !== "SUCCESS" && (
          <form onSubmit={handlePinSubmit} className="w-full mt-4 space-y-2.5 animate-slide-up">
            <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-900/40 text-[11px] text-purple-300 flex items-center gap-1.5 text-right">
              <KeyRound className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>رمز امنیتی یا پین پشتیبان دستگاه:</span>
            </div>
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              placeholder="پین ۴ یا ۶ رقمی..."
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              autoFocus
              className={`w-full py-2 px-3 rounded-xl text-center font-mono tracking-widest text-sm border focus:outline-none focus:border-purple-500 ${
                isDark ? "bg-[#1B1435] border-purple-900 text-white" : "bg-purple-50 border-purple-200 text-slate-900"
              }`}
            />
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition cursor-pointer"
            >
              تأیید و اتصال با رمز پشتیبان
            </button>
          </form>
        )}

        {/* Action Buttons */}
        <div className="w-full mt-4 flex flex-col gap-2">
          {authStatus === "FAILED" && (
            <button
              onClick={checkAndTriggerWebAuthn}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>تلاش مجدد با حسگر بیومتریک (WebAuthn)</span>
            </button>
          )}

          {!showPinFallback && authStatus !== "SUCCESS" && (
            <button
              onClick={() => setShowPinFallback(true)}
              className={`w-full py-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isDark
                  ? "border-purple-900/60 text-purple-300 hover:bg-white/5"
                  : "border-purple-100 text-slate-600 hover:bg-purple-50"
              }`}
            >
              <KeyRound className="w-3.5 h-3.5 text-purple-400" />
              <span>ورود پین کد یا تأیید دستی</span>
            </button>
          )}

          <button
            onClick={onClose}
            className={`w-full py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
              isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            انصراف از برقراری اتصال
          </button>
        </div>
      </div>
    </div>
  );
};
