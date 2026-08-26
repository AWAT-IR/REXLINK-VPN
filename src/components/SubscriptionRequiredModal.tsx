import React from "react";
import { X, ShoppingBag, ShieldAlert, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";

interface SubscriptionRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShop: () => void;
  theme?: "light" | "dark";
  t: Translations;
}

export const SubscriptionRequiredModal: React.FC<SubscriptionRequiredModalProps> = ({
  isOpen,
  onClose,
  onOpenShop,
  theme = "light",
  t
}) => {
  if (!isOpen) return null;

  const isDark = theme === "dark";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none animate-fade-in">
      <div
        className={`w-full max-w-sm rounded-[32px] p-6 shadow-2xl relative overflow-hidden transition-all animate-slide-up ${
          isDark
            ? "bg-[#161226] text-[#F3F0FF] border border-purple-900/60"
            : "bg-white text-[#1E1B4B] border border-purple-100 shadow-[0_20px_50px_rgba(124,58,237,0.15)]"
        }`}
      >
        {/* Decorative background glow */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-purple-600/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-rose-600/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 rtl:right-auto rtl:left-4 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
            isDark
              ? "bg-[#251F3D] text-purple-300 hover:text-white"
              : "bg-purple-50 text-slate-500 hover:text-slate-900"
          }`}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon & Title */}
        <div className="text-center pt-2 pb-4">
          <div className="w-16 h-16 rounded-3xl mx-auto mb-4 bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
            <ShoppingBag className="w-8 h-8" />
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>نیاز به اشتراک فعال</span>
          </div>

          <h3 className={`text-lg font-black tracking-tight mb-2 ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
            خرید اشتراک برای برقراری اتصال
          </h3>

          <p className={`text-xs leading-relaxed px-2 ${isDark ? "text-purple-300/80" : "text-[#6B7280]"}`}>
            حساب کاربری شما در حال حاضر فاقد اشتراک فعال است. برای اتصال به سرورهای پرسرعت و پایدار، لطفاً ابتدا یکی از طرح‌های اشتراک (مثلاً طرح ۱ ماهه) را از فروشگاه تهیه فرمایید.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className={`p-3.5 rounded-2xl mb-5 space-y-2 text-xs ${
          isDark ? "bg-[#1F1936] border border-purple-900/40 text-purple-200" : "bg-purple-50/70 border border-purple-100 text-[#4C1D95]"
        }`}>
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>پروتکل‌های پرسرعت VLESS، VMess و Trojan</span>
          </div>
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>ترافیک پرسرعت نامحدود و بدون قطعی</span>
          </div>
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>پشتیبانی اختصاصی ۲۴ ساعته در تلگرام</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => {
              onClose();
              onOpenShop();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#6366F1] text-white text-xs font-black shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.98] hover:opacity-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>ورود به فروشگاه و خرید طرح ۱ ماهه</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>

          <button
            onClick={onClose}
            className={`w-full py-2.5 text-center text-xs font-bold transition cursor-pointer rounded-xl ${
              isDark ? "text-purple-400 hover:text-purple-200" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            انصراف و بستن
          </button>
        </div>
      </div>
    </div>
  );
};
