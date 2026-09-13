import React, { useState, useEffect } from "react";
import {
  CreditCard,
  Plus,
  Trash2,
  Edit2,
  Check,
  CheckCircle2,
  Sparkles,
  Zap,
  Users,
  Clock,
  HardDrive,
  X
} from "lucide-react";
import { VpnPlan } from "../../types";

interface PlansTabProps {
  theme: "light" | "dark";
}

export const PlansTab: React.FC<PlansTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [plans, setPlans] = useState<VpnPlan[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Add / Edit Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any | null>(null);
  const [formName, setFormName] = useState("");
  const [formPrice, setFormPrice] = useState("99000");
  const [formDays, setFormDays] = useState("30");
  const [formTraffic, setFormTraffic] = useState("50");
  const [formDeviceLimit, setFormDeviceLimit] = useState("2");
  const [formIsPopular, setFormIsPopular] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/plans");
      const data = await res.json();
      if (data.success && data.plans) {
        setPlans(data.plans);
      }
    } catch (e) {
      console.error("Failed to load plans", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingPlan(null);
    setFormName("پلن اختصاصی جدید");
    setFormPrice("99000");
    setFormDays("30");
    setFormTraffic("50");
    setFormDeviceLimit("2");
    setFormIsPopular(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (plan: any) => {
    setEditingPlan(plan);
    setFormName(plan.name);
    setFormPrice(String(plan.price));
    setFormDays(String(plan.durationDays || 30));
    setFormTraffic(String(plan.trafficGb || 50));
    setFormDeviceLimit(String(plan.deviceLimit || 2));
    setFormIsPopular(Boolean(plan.isPopular));
    setIsModalOpen(true);
  };

  const handleSavePlan = async () => {
    const payload = {
      name: formName,
      price: Number(formPrice) || 0,
      durationDays: Number(formDays) || 30,
      trafficGb: Number(formTraffic) || 50,
      deviceLimit: Number(formDeviceLimit) || 2,
      isPopular: formIsPopular,
      features: [
        `ترافیک پرسرعت ${formTraffic} گیگابایت`,
        `اتصال همزمان ${formDeviceLimit} کاربر`,
        "پشتیبانی از Reality و Cisco AnyConnect",
        "تضمین پایداری و آی‌پی تمیز"
      ]
    };

    try {
      if (editingPlan) {
        await fetch(`/api/admin/plans/${editingPlan.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        setAlertMsg("پلن با موفقیت ویرایش شد.");
      } else {
        await fetch("/api/admin/plans", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        setAlertMsg("پلن جدید به لیست تعرفه‌ها اضافه شد.");
      }
      setIsModalOpen(false);
      fetchPlans();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setAlertMsg(null), 3000);
    }
  };

  const handleDeletePlan = async (id: string, name: string) => {
    if (!window.confirm(`آیا از حذف تعرفه "${name}" اطمینان دارید؟`)) return;
    try {
      await fetch(`/api/admin/plans/${id}`, { method: "DELETE" });
      setAlertMsg(`پلن "${name}" حذف شد.`);
      fetchPlans();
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
          <span className="text-[10px] text-emerald-100">بروز شد</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-amber-400" />
            <span>مدیریت پلن‌ها، بسته‌های ترافیکی و قیمت‌گذاری</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            تنظیم قیمت‌ها به تومان، حجم ترافیک، مدت زمان اعتبار و تعداد کاربران مجاز
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md shadow-amber-600/25 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ایجاد تعرفه جدید</span>
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {plans.map((plan: any) => (
          <div
            key={plan.id}
            className={`p-5 rounded-[24px] border flex flex-col justify-between relative transition-all ${
              plan.isPopular
                ? isDark
                  ? "bg-gradient-to-b from-purple-950/40 via-[#181230] to-[#120E24] border-purple-500/50 shadow-lg shadow-purple-950/40"
                  : "bg-gradient-to-b from-purple-50 via-white to-white border-purple-300 shadow-sm"
                : isDark
                ? "bg-[#130E26] border-purple-900/30"
                : "bg-white border-slate-200 shadow-xs"
            }`}
          >
            <div>
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute top-4 start-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  <span>پرفروش‌ترین</span>
                </div>
              )}

              <div className="flex items-start justify-end gap-1 mb-3">
                <button
                  onClick={() => handleOpenEdit(plan)}
                  className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                    isDark
                      ? "bg-[#1C1635] border-purple-900/40 text-slate-300 hover:text-white"
                      : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                  }`}
                  title="ویرایش تعرفه"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeletePlan(plan.id, plan.name)}
                  className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                    isDark
                      ? "bg-rose-950/40 border-rose-900/40 text-rose-400 hover:bg-rose-900/60"
                      : "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
                  }`}
                  title="حذف تعرفه"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="text-base font-black text-slate-100 dark:text-white mt-1">
                {plan.name}
              </h3>

              <div className="my-3 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-emerald-400 font-mono">
                  {plan.price > 0 ? plan.price.toLocaleString("fa-IR") : "رایگان"}
                </span>
                {plan.price > 0 && (
                  <span className="text-xs text-slate-400 font-bold">تومان</span>
                )}
              </div>

              {/* Specs Pills */}
              <div className="grid grid-cols-3 gap-2 my-3 p-2.5 rounded-xl bg-purple-950/20 border border-purple-900/20 text-center text-[11px]">
                <div>
                  <Clock className="w-3.5 h-3.5 text-purple-400 mx-auto mb-1" />
                  <span className="text-slate-300 font-bold block">
                    {plan.durationDays || 30} روز
                  </span>
                </div>
                <div>
                  <HardDrive className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-1" />
                  <span className="text-slate-300 font-bold block">
                    {plan.trafficGb} GB
                  </span>
                </div>
                <div>
                  <Users className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
                  <span className="text-slate-300 font-bold block">
                    {plan.deviceLimit || 2} کاربر
                  </span>
                </div>
              </div>

              {/* Features list */}
              <div className="space-y-1.5 my-3 text-xs text-slate-300">
                {(plan.features || []).map((feat: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-purple-900/20 text-[11px] text-slate-400 flex justify-between">
              <span>شناسه پلن: {plan.id}</span>
              <span className="text-emerald-400 font-bold">وضعیت: فعال</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div
            className={`w-full max-w-md rounded-[24px] p-6 border shadow-2xl ${
              isDark
                ? "bg-[#130E26] border-purple-800/50 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/20">
              <h3 className="text-base font-black">
                {editingPlan ? "ویرایش تعرفه اشتراک" : "ایجاد تعرفه جدید"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold mb-1">عنوان پلن:</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">قیمت (تومان):</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">حجم ترافیک (گیگابایت):</label>
                  <input
                    type="number"
                    value={formTraffic}
                    onChange={(e) => setFormTraffic(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مدت زمان (روز):</label>
                  <input
                    type="number"
                    value={formDays}
                    onChange={(e) => setFormDays(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">تعداد کاربر همزمان:</label>
                  <input
                    type="number"
                    value={formDeviceLimit}
                    onChange={(e) => setFormDeviceLimit(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono font-bold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer mt-2">
                <input
                  type="checkbox"
                  checked={formIsPopular}
                  onChange={(e) => setFormIsPopular(e.target.checked)}
                  className="rounded accent-purple-600"
                />
                <span className="font-bold">برچسب پرفروش‌ترین و پیشنهاد ویژه</span>
              </label>
            </div>

            <div className="mt-6 pt-4 border-t border-purple-900/20 flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer"
              >
                انصراف
              </button>
              <button
                onClick={handleSavePlan}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                ذخیره تعرفه
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
