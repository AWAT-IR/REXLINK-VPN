import React, { useState } from "react";
import {
  HardDriveDownload,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Database,
  FileJson,
  Download,
  ShieldCheck
} from "lucide-react";

interface BackupTabProps {
  theme: "light" | "dark";
  onRefresh: () => void;
}

export const BackupTab: React.FC<BackupTabProps> = ({ theme, onRefresh }) => {
  const isDark = theme === "dark";
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const handleExportBackup = async () => {
    setIsExporting(true);
    try {
      const res = await fetch("/api/admin/backup/export");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rexlink_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setAlertMsg("فایل پشتیبان کامل سیستم (JSON) با موفقیت دانلود شد.");
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
      setTimeout(() => setAlertMsg(null), 3500);
    }
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        setIsImporting(true);
        const parsed = JSON.parse(event.target?.result as string);
        const res = await fetch("/api/admin/backup/restore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed)
        });
        const data = await res.json();
        setAlertMsg(data.message || "دیتابیس سیستم با موفقیت بازیابی شد.");
        onRefresh();
      } catch (err) {
        alert("فایل پشتیبان نامعتبر است یا ساختار JSON همخوانی ندارد.");
      } finally {
        setIsImporting(false);
        setTimeout(() => setAlertMsg(null), 3500);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {alertMsg && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{alertMsg}</span>
          </div>
          <span className="text-[10px] text-emerald-100">عملیات موفق</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
          <HardDriveDownload className="w-5 h-5 text-teal-400" />
          <span>مرکز پشتیبان‌گیری، برون‌بری و بازیابی کامل داده‌های زیرساخت</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          تهیه نسخه پشتیبان با فرمت استاندارد JSON شامل تمام سرورها، کاربران، تعرفه‌ها، سفارشات و تنظیمات فایروال
        </p>
      </div>

      {/* Grid for Export & Import */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Card */}
        <div
          className={`p-6 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
              <Download className="w-6 h-6" />
            </div>

            <h3 className="text-base font-black text-slate-100 dark:text-white mb-2">
              برون‌بری کامل داده‌ها (Export Backup)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              یک آرشیو فشرده و امن از کل ساختار سیستم را دانلود کنید تا در مواقع مهاجرت به سرور جدید یا بازنشانی سیستم بتوانید در کمتر از چند ثانیه تمام سرویس‌ها را بالا بیاورید.
            </p>
          </div>

          <button
            onClick={handleExportBackup}
            disabled={isExporting}
            className="mt-6 w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-teal-600/25 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <FileJson className="w-4 h-4" />
            <span>{isExporting ? "در حال تولید بک‌آپ..." : "دانلود فایل پشتیبان (JSON)"}</span>
          </button>
        </div>

        {/* Import Card */}
        <div
          className={`p-6 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
              <Upload className="w-6 h-6" />
            </div>

            <h3 className="text-base font-black text-slate-100 dark:text-white mb-2">
              بازیابی داده‌ها (Restore Database)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              فایل JSON بک‌آپ قبلی خود را انتخاب کنید تا تمام سرورها، کاربران، سهمیه‌ها و تعرفه‌ها به وضعیت قبلی بازگردانده شوند.
            </p>
          </div>

          <div className="mt-6">
            <label className="w-full py-3 rounded-xl border border-purple-600/50 hover:bg-purple-600/10 text-purple-300 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              <span>{isImporting ? "در حال بازیابی اطلاعات..." : "انتخاب فایل بک‌آپ و بازیابی"}</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportBackup}
                disabled={isImporting}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
