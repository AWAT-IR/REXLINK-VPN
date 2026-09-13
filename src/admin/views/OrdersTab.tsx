import React, { useState, useEffect } from "react";
import {
  Receipt,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Check,
  CreditCard,
  ArrowUpRight,
  Filter
} from "lucide-react";
import { AdminOrder } from "../types";

interface OrdersTabProps {
  theme: "light" | "dark";
}

export const OrdersTab: React.FC<OrdersTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      if (data.success && data.orders) {
        setOrders(data.orders);
      }
    } catch (e) {
      console.error("Failed to load orders", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, newStatus: "COMPLETED" | "FAILED") => {
    try {
      await fetch(`/api/admin/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      setAlertMsg(`وضعیت سفارش تغییر کرد به: ${newStatus === "COMPLETED" ? "موفق" : "رد شده"}`);
      fetchOrders();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setAlertMsg(null), 3000);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.username.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search) ||
      o.trackingCode.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = orders
    .filter((o) => o.status === "COMPLETED")
    .reduce((acc, curr) => acc + curr.amount, 0);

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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Receipt className="w-5 h-5 text-pink-400" />
            <span>مدیریت فاکتورها، سفارشات و تراکنش‌های بانکی</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            بررسی پرداخت‌های درگاه زرین‌پال، کارت به کارت، ارز دیجیتال تتر و فعال‌سازی فوری
          </p>
        </div>

        {/* Total Revenue Pill */}
        <div
          className={`px-4 py-2 rounded-2xl border flex items-center gap-3 shrink-0 ${
            isDark
              ? "bg-[#181230] border-purple-900/40"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <CreditCard className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-[10px] text-slate-400 block font-bold">
              مجموع درآمدهای وصول شده:
            </span>
            <span className="text-sm font-black text-emerald-400 font-mono">
              {totalRevenue.toLocaleString("fa-IR")} تومان
            </span>
          </div>
        </div>
      </div>

      {/* Search & Status Filters */}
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
            placeholder="جستجوی فاکتور (شماره فاکتور، کد پیگیری، نام کاربری، موبایل)..."
            className="w-full py-2 ps-9 pe-3 rounded-xl border border-purple-900/30 bg-transparent text-xs outline-none focus:border-purple-500 font-medium placeholder:text-slate-400"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={`px-3 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer ${
            isDark
              ? "bg-[#1C1635] border-purple-900/40 text-slate-200"
              : "bg-slate-50 border-slate-200 text-slate-700"
          }`}
        >
          <option value="ALL">تمام وضعیت‌های تراکنش</option>
          <option value="COMPLETED">موفق (تکمیل شده)</option>
          <option value="PENDING">در انتظار بررسی ادمین</option>
          <option value="FAILED">ناموفق / لغو شده</option>
        </select>
      </div>

      {/* Orders Table */}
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
                <th className="p-4 text-start">شماره فاکتور</th>
                <th className="p-4 text-start">مشترک و شماره تماس</th>
                <th className="p-4 text-start">تعرفه خریداری شده</th>
                <th className="p-4 text-start">مبلغ و درگاه</th>
                <th className="p-4 text-start">کد پیگیری و تاریخ</th>
                <th className="p-4 text-start">وضعیت</th>
                <th className="p-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-900/15">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    هیچ سفارشی مطابق جستجو یافت نشد.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const isCompleted = order.status === "COMPLETED";
                  const isPending = order.status === "PENDING";

                  return (
                    <tr
                      key={order.id}
                      className={isDark ? "hover:bg-[#181230]" : "hover:bg-slate-50"}
                    >
                      {/* Invoice Number */}
                      <td className="p-4 font-mono font-bold text-purple-300">
                        {order.invoiceNumber}
                      </td>

                      {/* User */}
                      <td className="p-4">
                        <span className="font-bold text-slate-100 dark:text-white block">
                          {order.username}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {order.phone}
                        </span>
                      </td>

                      {/* Plan */}
                      <td className="p-4 font-semibold text-slate-200">
                        {order.planName}
                      </td>

                      {/* Amount & Method */}
                      <td className="p-4">
                        <span className="font-mono font-bold text-emerald-400 block">
                          {order.amount.toLocaleString("fa-IR")} تومان
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {order.paymentMethod}
                        </span>
                      </td>

                      {/* Code & Date */}
                      <td className="p-4">
                        <span className="font-mono text-[11px] text-slate-300 block">
                          {order.trackingCode}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {order.date}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isCompleted
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : isPending
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                              : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-3 h-3" />}
                          {isPending && <Clock className="w-3 h-3" />}
                          {!isCompleted && !isPending && <XCircle className="w-3 h-3" />}
                          <span>
                            {isCompleted
                              ? "پرداخت تایید شد"
                              : isPending
                              ? "در انتظار تایید"
                              : "ناموفق"}
                          </span>
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-center">
                        {isPending ? (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleUpdateStatus(order.id, "COMPLETED")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] cursor-pointer"
                            >
                              تایید پرداخت
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(order.id, "FAILED")}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] cursor-pointer"
                            >
                              رد
                            </button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-500">نهایی شده</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
