import React, { useState } from "react";
import { X, UserPlus, Users, Calendar, HardDrive, Shield } from "lucide-react";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  theme: "light" | "dark";
}

export const AddUserModal: React.FC<AddUserModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  theme
}) => {
  const isDark = theme === "dark";
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("09");
  const [tier, setTier] = useState<"VIP" | "PRO" | "FREE">("VIP");
  const [trafficGb, setTrafficGb] = useState("60");
  const [durationDays, setDurationDays] = useState("30");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        username: username.trim(),
        phone: phone.trim(),
        serverAccessTier: tier,
        totalTrafficGb: Number(trafficGb) || 60,
        daysRemaining: Number(durationDays) || 30,
        planName: `اشتراک ${durationDays} روزه ${trafficGb} گیگ (${tier})`
      };

      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
      <div
        className={`w-full max-w-md rounded-[24px] p-6 border shadow-2xl ${
          isDark
            ? "bg-[#130E26] border-purple-800/50 text-white"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/20">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-black">ثبت و ایجاد اشتراک کاربر جدید</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold mb-1">نام کاربری مشترک:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="مثال: ali_rezaei"
              className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-bold"
              required
            />
          </div>

          <div>
            <label className="block font-bold mb-1">شماره همراه مشترک:</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09123456789"
              className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">سطح اشتراک و کیفیت سرورها:</label>
            <select
              value={tier}
              onChange={(e: any) => setTier(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border font-bold outline-none cursor-pointer ${
                isDark
                  ? "bg-[#1C1635] border-purple-900/40 text-slate-200"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <option value="VIP">سطح طلایی VIP (تمام سرورها + Reality + AnyConnect)</option>
              <option value="PRO">سطح استاندارد PRO (سرورهای عمومی پرسرعت)</option>
              <option value="FREE">تست رایگان (محدود)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">حجم کل ترافیک (GB):</label>
              <input
                type="number"
                value={trafficGb}
                onChange={(e) => setTrafficGb(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                required
              />
            </div>
            <div>
              <label className="block font-bold mb-1">مدت زمان اعتبار (روز):</label>
              <input
                type="number"
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                required
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 pt-1">
            * لینک اختصاصی سابسکریپشن (Sub URL) و QR Code به صورت خودکار برای اتصال به کلاینت‌های V2RayNG, Sing-box, AnyConnect و RexLink تولید می‌شود.
          </p>

          <div className="mt-6 pt-4 border-t border-purple-900/20 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              {isSubmitting ? "در حال ثبت..." : "صدور اشتراک و فعال‌سازی"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
