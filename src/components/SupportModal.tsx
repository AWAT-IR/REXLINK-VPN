import React, { useState } from "react";
import { X, Send, Bot, Headphones, MessageSquare, ExternalLink, ShieldCheck } from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "channel" | "bot" | "support";
  t: Translations;
}

export const SupportModal: React.FC<SupportModalProps> = ({
  isOpen,
  onClose,
  initialTab = "support",
  t
}) => {
  const [activeTab, setActiveTab] = useState<"channel" | "bot" | "support">(initialTab);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    {
      sender: "bot",
      text: "سلام! پشتیبانی ۲۴/۷ رکس‌وی‌پی‌ان آماده پاسخگویی به سوالات شما درباره کانفیگ‌ها، سرورها و سرعت اتصال است."
    }
  ]);
  const [inputVal, setInputVal] = useState("");

  if (!isOpen) return null;

  const handleSend = () => {
    if (!inputVal.trim()) return;
    const userMsg = inputVal;
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInputVal("");

    setTimeout(() => {
      let reply = "تست پینگ و وضعیت مسیریابی بررسی شد. تمام سرورهای اختصاصی در بهترین وضعیت و ظرفیت ۱۰۰٪ فعال هستند.";
      if (userMsg.toLowerCase().includes("speed") || userMsg.includes("سرعت") || userMsg.includes("کند")) {
        reply = "پیشنهاد می‌کنیم از حالت 'سرور هوشمند' یا سرور فرانکفورت با پروتکل WireGuard استفاده کنید تا کمترین تاخیر (Latency) را تجربه کنید.";
      } else if (userMsg.toLowerCase().includes("buy") || userMsg.includes("خرید") || userMsg.includes("حساب")) {
        reply = "می‌توانید حجم یا اشتراک جدید خود را به راحتی از بخش فروشگاه داخل منو خریداری نمایید.";
      }
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div className="w-full max-w-lg bg-[#F4F3F9] sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[90vh] flex flex-col shadow-2xl border border-purple-100/60 overflow-hidden animate-slide-up">
        {/* Top Handle */}
        <div className="w-14 h-1.5 bg-[#DDD6FE] rounded-full mx-auto mb-4 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center">
              <MVPNLogo className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#1E1B4B] tracking-tight">
                {t.support}
              </h2>
              <p className="text-xs text-[#8E8A9F]">
                پشتیبانی ۲۴ ساعته و کانال اطلاع‌رسانی
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-purple-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 gap-2 mb-4 shrink-0">
          <button
            onClick={() => setActiveTab("support")}
            className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === "support"
                ? "bg-[#7C3AED] text-white shadow-sm"
                : "bg-white text-[#8E8A9F] border border-purple-100"
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>{t.liveSupport}</span>
          </button>

          <button
            onClick={() => setActiveTab("channel")}
            className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === "channel"
                ? "bg-[#7C3AED] text-white shadow-sm"
                : "bg-white text-[#8E8A9F] border border-purple-100"
            }`}
          >
            <Send className="w-3.5 h-3.5 -rotate-45" />
            <span>{t.telegramChannel}</span>
          </button>

          <button
            onClick={() => setActiveTab("bot")}
            className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === "bot"
                ? "bg-[#7C3AED] text-white shadow-sm"
                : "bg-white text-[#8E8A9F] border border-purple-100"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{t.telegramBot}</span>
          </button>
        </div>

        {/* Content based on tab */}
        {activeTab === "support" ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Chat message box */}
            <div className="flex-1 bg-white rounded-2xl p-4 overflow-y-auto space-y-3 mb-3 border border-purple-100/80 shadow-inner">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs ${
                      m.sender === "user"
                        ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white rounded-br-none"
                        : "bg-[#F4F3F9] text-[#1E1B4B] rounded-bl-none border border-purple-100"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input row */}
            <div className="flex gap-2 shrink-0">
              <input
                type="text"
                placeholder="پیام خود را بنویسید..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-white rounded-xl px-4 py-2.5 text-xs text-[#1E1B4B] placeholder:text-[#8E8A9F] border border-purple-100 focus:outline-none focus:border-[#7C3AED]"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2.5 bg-[#7C3AED] text-white rounded-xl font-bold text-xs hover:bg-[#6D28D9] transition cursor-pointer"
              >
                ارسال
              </button>
            </div>
          </div>
        ) : activeTab === "channel" ? (
          <div className="flex-1 bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-purple-100">
            <div className="w-14 h-14 rounded-2xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center mb-3">
              <Send className="w-7 h-7 -rotate-45" />
            </div>
            <h3 className="text-base font-bold text-[#1E1B4B]">کانال رسمی تلگرام REXVPN</h3>
            <p className="text-xs text-[#8E8A9F] mt-1 max-w-xs">
              دریافت آخرین اخبار، سرورهای جدید پرسرعت و اطلاع‌رسانی وضعیت اتصال شبکه
            </p>
            <a
              href="https://t.me/REXVPN_Official"
              target="_blank"
              rel="noreferrer"
              className="mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold text-xs flex items-center gap-2 shadow-md hover:brightness-105"
            >
              <span>عضویت در کانال @REXVPN_Official</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <div className="flex-1 bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-purple-100">
            <div className="w-14 h-14 rounded-2xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center mb-3">
              <Bot className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-[#1E1B4B]">ربات هوشمند تلگرام REXVPN</h3>
            <p className="text-xs text-[#8E8A9F] mt-1 max-w-xs">
              دریافت لینک‌های اتصال سریع، استعلام حجم باقیمانده و تمدید خودکار
            </p>
            <a
              href="https://t.me/REXVPN_AutoBot"
              target="_blank"
              rel="noreferrer"
              className="mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold text-xs flex items-center gap-2 shadow-md hover:brightness-105"
            >
              <span>شروع کار با ربات @REXVPN_AutoBot</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
