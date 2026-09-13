import React, { useState } from "react";
import {
  Users,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Calendar,
  Lock,
  Unlock,
  Trash2,
  Copy,
  Check,
  QrCode,
  Shield,
  Zap,
  Sliders,
  ExternalLink,
  ChevronDown,
  X
} from "lucide-react";

interface UsersTabProps {
  users: any[];
  theme: "light" | "dark";
  onRefresh: () => void;
  onOpenAddUser: () => void;
}

export const UsersTab: React.FC<UsersTabProps> = ({
  users,
  theme,
  onRefresh,
  onOpenAddUser
}) => {
  const isDark = theme === "dark";
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [actionAlert, setActionAlert] = useState<string | null>(null);

  // QR Modal
  const [qrUser, setQrUser] = useState<any | null>(null);

  // Batch action state
  const [isProcessingBatch, setIsProcessingBatch] = useState(false);

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchTier = tierFilter === "ALL" || u.serverAccessTier === tierFilter;
    const matchStatus = statusFilter === "ALL" || u.status === statusFilter;
    return matchSearch && matchTier && matchStatus;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleUserAction = async (userId: string, action: string, value?: any) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/action`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, value })
      });
      const data = await res.json();
      setActionAlert(data.message || "عملیات با موفقیت انجام گردید.");
      onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setActionAlert(null), 3000);
    }
  };

  const handleDeleteUser = async (userId: string, username: string) => {
    if (!window.confirm(`آیا از حذف اشتراک کاربر "${username}" مطمئن هستید؟`)) return;
    try {
      await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
      setActionAlert(`کاربر "${username}" با موفقیت حذف شد.`);
      onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setActionAlert(null), 3000);
    }
  };

  const handleSelectAll = () => {
    if (selectedUserIds.length === filteredUsers.length) {
      setSelectedUserIds([]);
    } else {
      setSelectedUserIds(filteredUsers.map((u) => u.id));
    }
  };

  const handleBatchAction = async (action: string) => {
    if (selectedUserIds.length === 0) return;
    setIsProcessingBatch(true);
    try {
      const res = await fetch("/api/admin/users/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          userIds: selectedUserIds,
          extraDays: 30
        })
      });
      const data = await res.json();
      setActionAlert(data.message || "عملیات گروهی انجام شد.");
      setSelectedUserIds([]);
      onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingBatch(false);
      setTimeout(() => setActionAlert(null), 3500);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Alert banner */}
      {actionAlert && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg shadow-emerald-600/20">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{actionAlert}</span>
          </div>
          <span className="text-[10px] text-emerald-100">سامانه بروزرسانی شد</span>
        </div>
      )}

      {/* Top action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>مدیریت کاربران، اشتراک‌ها و صدور کانفیگ</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            تخصیص سهمیه ترافیک، لینک اشتراک هوشمند (Sub URL)، فعال‌سازی و تمدید
          </p>
        </div>

        <button
          onClick={onOpenAddUser}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/25 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ثبت کاربر و اشتراک جدید</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div
        className={`p-4 rounded-[20px] border flex flex-col md:flex-row md:items-center justify-between gap-3 ${
          isDark
            ? "bg-[#130E26] border-purple-900/30"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی مشترک (نام کاربری، شماره موبایل، ایمیل)..."
            className="w-full py-2 ps-9 pe-3 rounded-xl border border-purple-900/30 bg-transparent text-xs outline-none focus:border-purple-500 font-medium placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Tier filter */}
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className={`px-3 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer ${
              isDark
                ? "bg-[#1C1635] border-purple-900/40 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-700"
            }`}
          >
            <option value="ALL">تمام سطوح کاربری</option>
            <option value="VIP">سطح طلایی VIP</option>
            <option value="PRO">سطح استاندارد PRO</option>
            <option value="FREE">حساب آزمایشی رایگان</option>
          </select>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`px-3 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer ${
              isDark
                ? "bg-[#1C1635] border-purple-900/40 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-700"
            }`}
          >
            <option value="ALL">تمام وضعیت‌ها</option>
            <option value="ACTIVE">فقط فعال‌ها (Active)</option>
            <option value="BANNED">مسدود شده‌ها (Banned)</option>
          </select>
        </div>
      </div>

      {/* Batch Actions Bar (when selected) */}
      {selectedUserIds.length > 0 && (
        <div className="p-3 rounded-xl bg-purple-900/30 border border-purple-600/40 flex items-center justify-between gap-3 text-xs animate-in fade-in">
          <span className="font-bold text-purple-200">
            {selectedUserIds.length} کاربر انتخاب شده‌اند:
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBatchAction("extend_days")}
              disabled={isProcessingBatch}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
            >
              تمدید ۳۰ روز برای همه
            </button>
            <button
              onClick={() => handleBatchAction("reset_usage")}
              disabled={isProcessingBatch}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold cursor-pointer"
            >
              صفر کردن مصرف ترافیک
            </button>
            <button
              onClick={() => handleBatchAction("suspend")}
              disabled={isProcessingBatch}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
            >
              مسدودسازی
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div
        className={`rounded-[24px] border overflow-hidden ${
          isDark
            ? "bg-[#130E26] border-purple-900/30"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead
              className={`border-b text-slate-400 font-bold uppercase tracking-wider ${
                isDark ? "bg-[#181230] border-purple-900/30" : "bg-slate-50 border-slate-200"
              }`}
            >
              <tr>
                <th className="p-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={
                      filteredUsers.length > 0 &&
                      selectedUserIds.length === filteredUsers.length
                    }
                    onChange={handleSelectAll}
                    className="rounded accent-purple-600"
                  />
                </th>
                <th className="p-4 text-start">کاربر و شماره تماس</th>
                <th className="p-4 text-start">پلن و سطح</th>
                <th className="p-4 text-start">مصرف ترافیک</th>
                <th className="p-4 text-start">اعتبار باقی‌مانده</th>
                <th className="p-4 text-start">لینک اشتراک (Sub)</th>
                <th className="p-4 text-center">عملیات ادمین</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-900/15">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    هیچ کاربری با این مشخصات یافت نشد.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isSelected = selectedUserIds.includes(user.id);
                  const isBanned = user.status === "BANNED";
                  const usedGb = (user.usedTrafficMb / 1024).toFixed(1);
                  const totalGb = user.totalTrafficGb;
                  const usagePercent = Math.min(
                    100,
                    Math.round((user.usedTrafficMb / (totalGb * 1024)) * 100)
                  );

                  return (
                    <tr
                      key={user.id}
                      className={`transition-colors ${
                        isSelected
                          ? "bg-purple-950/30"
                          : isDark
                          ? "hover:bg-[#181230]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedUserIds([...selectedUserIds, user.id]);
                            } else {
                              setSelectedUserIds(selectedUserIds.filter((id) => id !== user.id));
                            }
                          }}
                          className="rounded accent-purple-600"
                        />
                      </td>

                      {/* User & Phone */}
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                            {user.username?.charAt(0)?.toUpperCase() || "U"}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-100 dark:text-white">
                                {user.username}
                              </span>
                              {isBanned && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                                  مسدود
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 font-mono">
                              {user.phone}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Plan & Tier */}
                      <td className="p-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider mb-1 ${
                            user.serverAccessTier === "VIP"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                              : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                          }`}
                        >
                          {user.serverAccessTier}
                        </span>
                        <span className="block text-[11px] text-slate-300 truncate max-w-xs">
                          {user.planName}
                        </span>
                      </td>

                      {/* Traffic Usage Progress */}
                      <td className="p-4">
                        <div className="w-36">
                          <div className="flex justify-between text-[11px] mb-1 font-mono">
                            <span className="text-slate-300 font-bold">{usedGb} GB</span>
                            <span className="text-slate-400">/ {totalGb} GB</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-purple-950/40 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                usagePercent > 85 ? "bg-rose-500" : "bg-emerald-500"
                              }`}
                              style={{ width: `${usagePercent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Days Remaining */}
                      <td className="p-4">
                        <span
                          className={`font-mono font-bold ${
                            user.daysRemaining <= 5 ? "text-rose-400" : "text-emerald-400"
                          }`}
                        >
                          {user.daysRemaining} روز
                        </span>
                        <span className="block text-[10px] text-slate-400">
                          انقضا: {user.expireDate?.split(" - ")[0]}
                        </span>
                      </td>

                      {/* Subscription Link & QR */}
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCopy(user.subscriptionUrl, user.id)}
                            className={`px-2 py-1 rounded-lg border text-[11px] font-mono flex items-center gap-1 transition-all cursor-pointer ${
                              copiedId === user.id
                                ? "bg-emerald-950 border-emerald-500 text-emerald-300"
                                : isDark
                                ? "bg-[#181230] border-purple-900/40 text-purple-300 hover:bg-purple-900/30"
                                : "bg-slate-100 border-slate-200 text-purple-700"
                            }`}
                            title="کپی لینک اختصاصی اشتراک هوشمند"
                          >
                            {copiedId === user.id ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>کپی لینک</span>
                          </button>

                          <button
                            onClick={() => setQrUser(user)}
                            className="p-1.5 rounded-lg border border-purple-900/40 text-slate-400 hover:text-white transition-all cursor-pointer"
                            title="نمایش QR Code اشتراک"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Admin Actions */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => handleUserAction(user.id, "extend_30_days")}
                            className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
                            title="تمدید ۳۰ روزه اعتبار"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleUserAction(user.id, "reset_usage")}
                            className="p-1.5 rounded-lg text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
                            title="صفر کردن ترافیک مصرفی"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleUserAction(user.id, "toggle_status")}
                            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                              isBanned
                                ? "text-amber-400 hover:bg-amber-500/20"
                                : "text-slate-400 hover:bg-rose-500/20 hover:text-rose-400"
                            }`}
                            title={isBanned ? "رفع انسداد کاربر" : "مسدودسازی کاربر"}
                          >
                            {isBanned ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                          </button>

                          <button
                            onClick={() => handleDeleteUser(user.id, user.username)}
                            className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer"
                            title="حذف دائمی کاربر"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Code Modal */}
      {qrUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div
            className={`w-full max-w-sm rounded-[24px] p-6 border shadow-2xl text-center ${
              isDark
                ? "bg-[#130E26] border-purple-800/50 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-black text-sm">QR Code اشتراک هوشمند</h3>
              <button
                onClick={() => setQrUser(null)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated QR Code Frame */}
            <div className="p-4 bg-white rounded-2xl mx-auto inline-block shadow-inner mb-4">
              <div className="w-48 h-48 bg-slate-900 rounded-xl p-3 flex flex-col justify-between items-center relative overflow-hidden">
                <div className="w-full h-full border-4 border-dashed border-cyan-400/40 rounded-lg flex items-center justify-center">
                  <QrCode className="w-32 h-32 text-cyan-400" />
                </div>
              </div>
            </div>

            <h4 className="font-bold text-xs">{qrUser.username}</h4>
            <p className="text-[11px] text-slate-400 font-mono mt-1 break-all select-all">
              {qrUser.subscriptionUrl}
            </p>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => handleCopy(qrUser.subscriptionUrl, "modal-qr")}
                className="flex-1 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                کپی لینک اشتراک
              </button>
              <button
                onClick={() => setQrUser(null)}
                className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
