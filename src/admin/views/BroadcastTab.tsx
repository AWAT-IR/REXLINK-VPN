import React, { useState, useEffect } from "react";
import {
  Megaphone,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Info,
  Send,
  Bell,
  Users
} from "lucide-react";
import { AdminBroadcast } from "../types";

interface BroadcastTabProps {
  theme: "light" | "dark";
}

export const BroadcastTab: React.FC<BroadcastTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [broadcasts, setBroadcasts] = useState<AdminBroadcast[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<"info" | "success" | "warning" | "urgent">("info");
  const [targetAudience, setTargetAudience] = useState<"ALL" | "VIP" | "PRO">("ALL");
  const [isSending, setIsSending] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchBroadcasts();
  }, []);

  const fetchBroadcasts = async () => {
    try {
      const res = await fetch("/api/admin/broadcasts");
      const data = await res.json();
      if (data.success && data.broadcasts) {
        setBroadcasts(data.broadcasts);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendBroadcast = async () => {
    if (!title.trim() || !message.trim()) return;
    setIsSending(true);
    try {
      await fetch("/api/admin/broadcasts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          message,
          severity,
          targetAudience
        })
      });
      setTitle("");
      setMessage("");
      setAlertMsg("اعلان با موفقیت برای کاربران ارسال گردید.");
      fetchBroadcasts();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSending(false);
      setTimeout(() => setAlertMsg(null), 3000);
    }
  };

  const handleDeleteBroadcast = async (id: string) => {
    try {
      await fetch(`/api/admin/broadcasts/${id}`, { method: "DELETE" });
      setAlertMsg("پیام اعلان حذف شد.");
      fetchBroadcasts();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setAlertMsg(null), 3000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {alertMsg && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{alertMsg}</span>
          </div>
          <span className="text-[10px] text-emerald-100">ارسال شد</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-violet-400" />
          <span>اطلاعیه و اعلان همگانی درون‌برنامه‌ای (In-App Push)</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          ارسال نوتیفیکیشن و پیام‌های فوری به تمام مشترکین اپلیکیشن یا فقط کاربران VIP
        </p>
      </div>

      {/* Composer Card & Active List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Composer */}
        <div
          className={`p-5 rounded-[24px] border ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <h3 className="text-sm font-black text-slate-100 dark:text-white mb-3">
            ایجاد اعلان جدید
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold mb-1">عنوان پیام:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: بروزرسانی سرورهای آلمان و هلند"
                className="w-full px-3 py-2 rounded-xl border border-purple-900/30 bg-transparent outline-none focus:border-purple-500 font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold mb-1">نوع اعلان (شدت):</label>
                <select
                  value={severity}
                  onChange={(e: any) => setSeverity(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border font-bold outline-none cursor-pointer ${
                    isDark ? "bg-[#1C1635] border-purple-900/40 text-slate-200" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <option value="info">اطلاعیه عادی (Info)</option>
                  <option value="success">خبر خوش / تخفیف (Success)</option>
                  <option value="warning">هشدار اختلال (Warning)</option>
                  <option value="urgent">فوری / تعویض سرور (Urgent)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">مخاطبان هدف:</label>
                <select
                  value={targetAudience}
                  onChange={(e: any) => setTargetAudience(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border font-bold outline-none cursor-pointer ${
                    isDark ? "bg-[#1C1635] border-purple-900/40 text-slate-200" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <option value="ALL">تمام کاربران اپلیکیشن</option>
                  <option value="VIP">فقط خریداران پلن VIP</option>
                  <option value="PRO">فقط خریداران پلن PRO</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold mb-1">متن پیام اعلان:</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="متن کامل اطلاعیه برای کاربران..."
                className="w-full p-3 rounded-xl border border-purple-900/30 bg-transparent outline-none focus:border-purple-500 font-medium"
              />
            </div>

            <button
              onClick={handleSendBroadcast}
              disabled={isSending || !title.trim() || !message.trim()}
              className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-violet-600/25 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              <Send className="w-4 h-4" />
              <span>{isSending ? "در حال ارسال..." : "ارسال فوری به اپلیکیشن کاربران"}</span>
            </button>
          </div>
        </div>

        {/* Active Broadcasts list */}
        <div
          className={`p-5 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <h3 className="text-sm font-black text-slate-100 dark:text-white mb-3">
              اعلان‌های فعال روی اپلیکیشن
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {broadcasts.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  در حال حاضر هیچ اعلانی در شبکه منتشر نشده است.
                </div>
              ) : (
                broadcasts.map((b) => (
                  <div
                    key={b.id}
                    className={`p-3.5 rounded-xl border ${
                      isDark
                        ? "bg-[#181230] border-purple-900/30"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            b.severity === "urgent"
                              ? "bg-rose-500 animate-ping"
                              : b.severity === "warning"
                              ? "bg-amber-500"
                              : b.severity === "success"
                              ? "bg-emerald-500"
                              : "bg-blue-500"
                          }`}
                        />
                        <h4 className="font-black text-xs text-slate-100 dark:text-white">
                          {b.title}
                        </h4>
                      </div>

                      <button
                        onClick={() => handleDeleteBroadcast(b.id)}
                        className="text-slate-400 hover:text-rose-400 cursor-pointer"
                        title="حذف اعلان"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 mt-1">{b.message}</p>

                    <div className="mt-3 pt-2 border-t border-purple-900/20 flex justify-between text-[10px] text-slate-400">
                      <span>مخاطبان: {b.targetAudience}</span>
                      <span>تاریخ: {b.createdAt}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
