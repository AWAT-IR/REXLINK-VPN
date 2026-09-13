import React, { useState } from "react";
import { X, Check, Zap, Sparkles, CreditCard, Gift, ShieldCheck, CheckCircle2 } from "lucide-react";
import { VpnPlan } from "../types";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  plans: VpnPlan[];
  onPurchase: (plan: VpnPlan) => void;
  t: Translations;
  theme?: "light" | "dark";
}

// Convert English numbers to Persian digits
const toPersianDigits = (num: number | string): string => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => farsiDigits[parseInt(d, 10)]);
};

// Format price in Toman with Persian digits
const formatPersianPrice = (price: number | string, discountPercent: number = 0): string => {
  const num = typeof price === "string" ? parseFloat(price) : price;
  if (isNaN(num) || num === 0) return "رایگان";
  
  let finalPrice = num < 100 ? Math.round(num * 10000) : num;
  if (discountPercent > 0) {
    finalPrice = Math.round(finalPrice * (1 - discountPercent / 100));
  }
  
  return `${toPersianDigits(finalPrice.toLocaleString("en-US"))} تومان`;
};

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  onClose,
  plans,
  onPurchase,
  t,
  theme = "light"
}) => {
  const [selectedPlan, setSelectedPlan] = useState<VpnPlan | null>(plans[2] || plans[1] || plans[0] || null);
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"gateway" | "card" | "crypto">("gateway");
  const [cardLastDigits, setCardLastDigits] = useState("");
  const [cryptoTxId, setCryptoTxId] = useState("");
  const [cryptoCopied, setCryptoCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<{ orderId: string; subKey: string } | null>(null);

  if (!isOpen) return null;

  const isDark = theme === "dark";

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoMessage({ text: "لطفاً کد تخفیف را وارد کنید", isError: true });
      return;
    }
    if (code === "VIP50" || code === "REX50" || code === "AWAT50") {
      setDiscountPercent(50);
      setPromoMessage({ text: "کد تخفیف ۵۰٪ ویژه با موفقیت اعمال شد!", isError: false });
    } else if (code === "REX20" || code === "OFF20") {
      setDiscountPercent(20);
      setPromoMessage({ text: "کد تخفیف ۲۰٪ اعمال شد.", isError: false });
    } else if (code === "REXVIP" || code === "AWAT") {
      setDiscountPercent(30);
      setPromoMessage({ text: "کد تخفیف ۳۰٪ VIP اعمال شد.", isError: false });
    } else {
      setDiscountPercent(0);
      setPromoMessage({ text: "کد تخفیف نامعتبر یا منقضی شده است.", isError: true });
    }
  };

  const handleBuy = () => {
    if (!selectedPlan) return;
    onPurchase(selectedPlan);
    const orderId = `REX-${Math.floor(100000 + Math.random() * 900000)}`;
    const subKey = `rex_${Math.random().toString(36).substring(2, 10)}`;
    setOrderReceipt({ orderId, subKey });
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div
        className={`w-full max-w-lg sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up transition-colors ${
          isDark
            ? "bg-[#151226] text-[#F3F0FF] border border-purple-900/50"
            : "bg-[#F4F3F9] text-[#1E1B4B] border border-purple-100/60"
        }`}
      >
        {/* Top Handle */}
        <div className={`w-14 h-1.5 rounded-full mx-auto mb-4 shrink-0 ${isDark ? "bg-purple-900/60" : "bg-[#DDD6FE]"}`} />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isDark ? "bg-purple-900/40 text-purple-300" : "bg-[#EDE9FE] text-[#7C3AED]"}`}>
              <MVPNLogo className="w-5 h-5" />
            </div>
            <div>
              <h2 className={`text-lg font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
                {t.storeTitle}
              </h2>
              <p className={`text-[11px] ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
                {t.storeSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
              isDark
                ? "bg-[#1E1A33] border border-purple-900/60 text-purple-200 hover:text-white"
                : "bg-white border border-purple-100 text-slate-500 hover:text-slate-900"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess && orderReceipt ? (
          <div className="py-6 flex flex-col items-center justify-center text-center animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 ring-8 ring-emerald-500/10">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3 className={`text-xl font-black ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
              فاکتور پرداخت شد و اشتراک فعال گردید!
            </h3>
            <p className={`text-xs mt-1 ${isDark ? "text-purple-300" : "text-[#8E8A9F]"}`}>
              سرویس شما بلافاصله در کلاود اختصاصی رکس‌لینک ساخته و تحویل داده شد.
            </p>

            {/* Receipt Summary Card */}
            <div className="w-full my-4 p-4 rounded-2xl bg-[#1A1433] border border-purple-900/40 text-right text-xs space-y-2">
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-purple-900/30">
                <span className="text-slate-400">شناسه پیگیری سفارش:</span>
                <span className="font-mono font-bold text-cyan-300">{orderReceipt.orderId}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-purple-900/30">
                <span className="text-slate-400">بسته خریداری‌شده:</span>
                <span className="font-bold text-purple-200">{selectedPlan?.name}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-purple-900/30">
                <span className="text-slate-400">کلید اشتراک اختصاصی (Sub Key):</span>
                <span className="font-mono text-emerald-400 font-bold">{orderReceipt.subKey}</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">روش پرداخت:</span>
                <span className="font-bold text-slate-200">
                  {paymentMethod === "gateway" ? "درگاه شتاب / شاپرک" : paymentMethod === "card" ? "کارت‌به‌کارت آنی" : "ارز دیجیتال تتر USDT"}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs cursor-pointer shadow-lg shadow-purple-900/30 transition"
            >
              اتمام و شروع استفاده از سرورهای اختصاصی
            </button>
          </div>
        ) : (
          <>
            {/* Plans List */}
            <div className="space-y-2 overflow-y-auto pr-1 flex-1 mb-2 custom-scrollbar max-h-52">
              {plans.map((plan) => {
                const isSelected = selectedPlan?.id === plan.id;
                const formattedPrice = formatPersianPrice(plan.price, discountPercent);
                const originalFormatted = formatPersianPrice(plan.price, 0);

                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? isDark
                          ? "bg-purple-950/40 border-[#8B5CF6] shadow-lg shadow-purple-950/50 ring-2 ring-[#8B5CF6]/30"
                          : "bg-[#FAF5FF] border-[#7C3AED] shadow-md ring-2 ring-[#7C3AED]/20"
                        : isDark
                        ? "bg-[#1C182E] border-purple-900/40 hover:border-purple-700/60 text-slate-200"
                        : "bg-white border-purple-100/80 hover:border-purple-200 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-gradient-to-tr from-[#7C3AED] to-[#9333EA] text-white shadow-md"
                            : isDark
                            ? "bg-[#251F3D] text-purple-300"
                            : "bg-[#F5F3FF] text-[#7C3AED]"
                        }`}
                      >
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-black ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
                            {plan.name}
                          </span>
                          {plan.isPopular && (
                            <span className="px-1.5 py-0.5 rounded text-[8px] font-black bg-gradient-to-r from-[#9333EA] to-[#6366F1] text-white">
                              VIP
                            </span>
                          )}
                        </div>
                        <p className={`text-[10px] mt-0.5 ${isDark ? "text-purple-300/80" : "text-[#8E8A9F]"}`}>
                          {toPersianDigits(plan.trafficGb || 30)} گیگابایت / {toPersianDigits(plan.durationDays || 30)} {t.days}
                        </p>
                      </div>
                    </div>
                    
                    {/* Persian Price Display */}
                    <div className="text-left rtl:text-right flex flex-col items-end rtl:items-start shrink-0">
                      {discountPercent > 0 && plan.price > 0 && (
                        <span className="text-[9px] text-rose-500 line-through font-bold">
                          {originalFormatted}
                        </span>
                      )}
                      <span className="text-sm font-black text-[#7C3AED] dark:text-[#A78BFA]">
                        {formattedPrice}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Commercial Payment Method Selector Tabs */}
            <div className="mb-3">
              <span className="block text-[11px] font-bold text-slate-300 mb-1.5">انتخاب روش پرداخت:</span>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/20 border border-purple-900/30 text-[10px] font-bold text-center">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("gateway")}
                  className={`py-1.5 px-2 rounded-lg transition cursor-pointer ${
                    paymentMethod === "gateway" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  درگاه شتاب آنلاین
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`py-1.5 px-2 rounded-lg transition cursor-pointer ${
                    paymentMethod === "card" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  کارت به کارت
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("crypto")}
                  className={`py-1.5 px-2 rounded-lg transition cursor-pointer ${
                    paymentMethod === "crypto" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  تتر USDT / TON
                </button>
              </div>

              {/* Card to Card Details */}
              {paymentMethod === "card" && (
                <div className="mt-2 p-2.5 rounded-xl bg-[#1A1433] border border-purple-900/30 text-[10px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">شماره کارت بانک سامان:</span>
                    <span className="font-mono font-bold text-purple-300">۶۲۱۹-۸۶۱۰-۳۳۴۴-۵۵۶۶</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">به نام:</span>
                    <span className="font-bold text-slate-200">سرورهای تجاری رکس‌لینک</span>
                  </div>
                  <input
                    type="text"
                    placeholder="۴ رقم آخر کارت واریزی یا شماره پیگیری..."
                    value={cardLastDigits}
                    onChange={(e) => setCardLastDigits(e.target.value)}
                    className="w-full mt-1.5 px-2.5 py-1.5 rounded-lg bg-black/40 border border-purple-900/50 text-[10px] text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              )}

              {/* Crypto Details */}
              {paymentMethod === "crypto" && (
                <div className="mt-2 p-2.5 rounded-xl bg-[#1A1433] border border-purple-900/30 text-[10px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">مبلغ معادل تتری:</span>
                    <span className="font-mono font-bold text-emerald-400">
                      ${selectedPlan ? (selectedPlan.price / 85000).toFixed(2) : "2.50"} USDT (TRC20)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">آدرس کیف پول TRC-20:</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText("TYDzsYUbEm5Y8UqX9vVv2K9bT4sW8xZ1Lm");
                        setCryptoCopied(true);
                        setTimeout(() => setCryptoCopied(false), 2000);
                      }}
                      className="text-purple-400 font-bold hover:underline cursor-pointer"
                    >
                      {cryptoCopied ? "کپی شد!" : "کپی آدرس"}
                    </button>
                  </div>
                  <div className="font-mono text-[9px] p-1.5 rounded bg-black/40 text-purple-200 break-all">
                    TYDzsYUbEm5Y8UqX9vVv2K9bT4sW8xZ1Lm
                  </div>
                </div>
              )}
            </div>

            {/* Promo Code Input */}
            <div className="space-y-1 mb-3 shrink-0">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Gift className="w-4 h-4 text-purple-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="کد تخفیف (مثال: VIP50 یا REX20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className={`w-full rounded-xl pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-1.5 text-xs border focus:outline-none focus:border-[#7C3AED] transition ${
                      isDark
                        ? "bg-[#1C182E] text-white border-purple-900/60 placeholder:text-purple-300/40"
                        : "bg-white text-[#1E1B4B] border-purple-100 placeholder:text-[#8E8A9F]"
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer ${
                    isDark
                      ? "bg-purple-900/50 text-purple-200 hover:bg-purple-800/60 border border-purple-800"
                      : "bg-purple-50 text-[#7C3AED] border border-purple-200 hover:bg-purple-100"
                  }`}
                >
                  اعمال
                </button>
              </div>
              {promoMessage && (
                <p className={`text-[10px] px-1 font-bold ${promoMessage.isError ? "text-rose-500" : "text-emerald-500"}`}>
                  {promoMessage.text}
                </p>
              )}
            </div>

            {/* Purchase CTA with Persian formatted total */}
            <button
              onClick={handleBuy}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] text-white font-bold text-xs shadow-[0_8px_24px_rgba(124,58,237,0.35)] hover:shadow-[0_10px_28px_rgba(124,58,237,0.45)] hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>
                {selectedPlan ? `پرداخت و صدور فوری فاکتور (${formatPersianPrice(selectedPlan.price, discountPercent)})` : t.buyPlan}
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

