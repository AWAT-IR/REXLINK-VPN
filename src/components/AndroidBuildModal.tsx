import React, { useState } from "react";
import {
  X,
  Download,
  Smartphone,
  Layers,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Zap,
  Github,
  Play,
  FileCode,
  Sparkles,
  Boxes,
  Cpu,
  Key,
  FolderArchive
} from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";

interface AndroidBuildModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
  t: Translations;
  onOpenKotlinCode?: () => void;
}

export const AndroidBuildModal: React.FC<AndroidBuildModalProps> = ({
  isOpen,
  onClose,
  theme = "light",
  t,
  onOpenKotlinCode
}) => {
  const [activeTab, setActiveTab] = useState<"github" | "studio" | "capacitor" | "pwa">("studio");
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  const isDark = theme === "dark";

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDownloadZip = () => {
    setIsDownloading(true);
    window.location.href = "/api/android/download-project";
    setTimeout(() => setIsDownloading(false), 3000);
  };

  const appUrl = "https://ais-pre-gxh5tg6ftc4kxbhkcudthc-425107392250.us-east1.run.app";

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-6 select-none animate-fade-in font-sans">
      <div
        className={`w-full max-w-4xl max-h-[92vh] rounded-[32px] shadow-2xl flex flex-col relative overflow-hidden transition-all ${
          isDark
            ? "bg-[#110D20] text-[#F3F0FF] border border-purple-900/60"
            : "bg-white text-[#1E1B4B] border border-purple-100 shadow-[0_25px_60px_rgba(124,58,237,0.2)]"
        }`}
      >
        {/* Decorative ambient highlights */}
        <div className="absolute top-0 right-1/4 w-96 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-48 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Top Header */}
        <div className="px-6 py-5 border-b flex items-center justify-between shrink-0 relative z-10 border-purple-100 dark:border-purple-900/40">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black tracking-tight">
                  تولید خروجی اندروید (APK و AAB Bundle)
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[10px] font-bold">
                  SDK 35 (Android 15)
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isDark ? "text-purple-300/70" : "text-slate-500"}`}>
                پکیج رسمی: <span className="font-mono font-bold text-[#7C3AED] dark:text-purple-300">com.architect.premiumvpn</span> / <span className="font-mono text-emerald-600 dark:text-emerald-400">ir.rexlink.app</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer shrink-0 ${
              isDark
                ? "bg-[#1E1736] text-purple-300 hover:text-white"
                : "bg-purple-50 text-slate-500 hover:text-slate-900"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className={`px-6 pt-3 pb-2 border-b flex gap-1.5 overflow-x-auto shrink-0 ${isDark ? "border-purple-900/40 bg-[#150F28]" : "border-purple-50 bg-[#FAF9FD]"}`}>
          <button
            onClick={() => setActiveTab("studio")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "studio"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark
                ? "text-purple-300 hover:bg-[#1F173B]"
                : "text-slate-600 hover:bg-purple-100/60"
            }`}
          >
            <Boxes className="w-4 h-4 text-emerald-300" />
            <span>۱. پروژه کاتلین نیتیو (Android Studio)</span>
          </button>

          <button
            onClick={() => setActiveTab("github")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "github"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark
                ? "text-purple-300 hover:bg-[#1F173B]"
                : "text-slate-600 hover:bg-purple-100/60"
            }`}
          >
            <Github className="w-4 h-4 text-amber-300" />
            <span>۲. بیلد خودکار ابری (GitHub Actions CI/CD)</span>
          </button>

          <button
            onClick={() => setActiveTab("capacitor")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "capacitor"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark
                ? "text-purple-300 hover:bg-[#1F173B]"
                : "text-slate-600 hover:bg-purple-100/60"
            }`}
          >
            <Terminal className="w-4 h-4 text-cyan-300" />
            <span>۳. تبدیل وب به اندروید (Capacitor)</span>
          </button>

          <button
            onClick={() => setActiveTab("pwa")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "pwa"
                ? "bg-[#7C3AED] text-white shadow-md shadow-purple-900/30"
                : isDark
                ? "text-purple-300 hover:bg-[#1F173B]"
                : "text-slate-600 hover:bg-purple-100/60"
            }`}
          >
            <Zap className="w-4 h-4 text-rose-300" />
            <span>۴. خروجی فوری (PWABuilder / TWA)</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Quick Overview Cards: AAB vs APK */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border ${isDark ? "bg-[#18122E] border-purple-900/40" : "bg-purple-50/60 border-purple-100"}`}>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center text-xs font-black">
                  AAB
                </div>
                <h4 className="text-xs font-black">Android App Bundle (.aab)</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 font-bold mr-auto rtl:mr-0 rtl:ml-auto">
                  گوگل پلی استور
                </span>
              </div>
              <p className={`text-[11px] leading-relaxed ${isDark ? "text-purple-300/80" : "text-slate-600"}`}>
                فرمت استاندارد و الزامی گوگل پلی استور با پشتیبانی از Dynamic Delivery. حجم دانلود را تا ۳۵٪ کاهش می‌دهد و فقط فایل‌های سازگار با پردازنده گوشی کاربر را ارسال می‌کند.
              </p>
              <div className="mt-2.5 pt-2 border-t border-purple-200/50 dark:border-purple-900/50 font-mono text-[10px] text-purple-700 dark:text-purple-300 truncate">
                ./gradlew bundleRelease
              </div>
            </div>

            <div className={`p-4 rounded-2xl border ${isDark ? "bg-[#18122E] border-emerald-900/30" : "bg-emerald-50/50 border-emerald-100"}`}>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-black">
                  APK
                </div>
                <h4 className="text-xs font-black">Android Package (.apk)</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold mr-auto rtl:mr-0 rtl:ml-auto">
                  نصب مستقیم
                </span>
              </div>
              <p className={`text-[11px] leading-relaxed ${isDark ? "text-emerald-300/80" : "text-slate-600"}`}>
                فایل نصبی مستقیم برای گوشی‌های کاربران بدون نیاز به استور، ارسال در کانال تلگرام، قرار دادن در وب‌سایت، یا نصب روی شبیه‌سازها و تلویزیون‌های هوشمند (Android TV).
              </p>
              <div className="mt-2.5 pt-2 border-t border-emerald-200/50 dark:border-emerald-900/50 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 truncate">
                ./gradlew assembleRelease
              </div>
            </div>
          </div>

          {/* TAB 1: ANDROID STUDIO (NATIVE KOTLIN) */}
          {activeTab === "studio" && (
            <div className="space-y-5 animate-fade-in">
              {/* Direct Download Box */}
              <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                isDark ? "bg-gradient-to-r from-emerald-950/40 to-purple-950/40 border-emerald-800/40" : "bg-gradient-to-r from-emerald-50 to-purple-50 border-emerald-200"
              }`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <FolderArchive className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-sm font-black">دانلود پکیج کامل سورس پروژه اندروید استودیو</h3>
                  </div>
                  <p className={`text-xs ${isDark ? "text-purple-200/80" : "text-slate-600"}`}>
                    حاوی تمامی فایل‌های Gradle، کاتلین، مانیفست، VpnService اختصاصی و کانفیگ ProGuard آماده باز کردن در Android Studio
                  </p>
                </div>

                <button
                  onClick={handleDownloadZip}
                  disabled={isDownloading}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-lg shadow-emerald-900/20 flex items-center gap-2 cursor-pointer transition active:scale-95 shrink-0"
                >
                  <Download className={`w-4 h-4 ${isDownloading ? "animate-bounce" : ""}`} />
                  <span>{isDownloading ? "در حال آماده‌سازی..." : "دانلود پروژه اندروید (ZIP)"}</span>
                </button>
              </div>

              {/* Build Commands */}
              <div className="space-y-3">
                <h4 className="text-xs font-black flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#7C3AED]" />
                  <span>دستورات خط فرمان (Terminal) در Android Studio</span>
                </h4>

                {/* Step 1: AAB Command */}
                <div className={`p-3.5 rounded-2xl border font-mono text-xs ${isDark ? "bg-[#0E0A1A] border-purple-900/50" : "bg-slate-900 text-slate-100 border-slate-800"}`}>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-purple-300 font-sans">
                    <span className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      ۱. ساخت فایل AAB (برای آپلود در Google Play Console)
                    </span>
                    <button
                      onClick={() => handleCopy("./gradlew bundleRelease", "cmd_aab")}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] transition cursor-pointer"
                    >
                      {copiedIndex === "cmd_aab" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIndex === "cmd_aab" ? "کپی شد" : "کپی"}</span>
                    </button>
                  </div>
                  <div className="text-emerald-400">$ ./gradlew bundleRelease</div>
                  <div className="text-[10px] text-slate-400 mt-1 font-sans">
                    مسیر خروجی: <span className="text-purple-300 font-mono">app/build/outputs/bundle/release/app-release.aab</span>
                  </div>
                </div>

                {/* Step 2: APK Command */}
                <div className={`p-3.5 rounded-2xl border font-mono text-xs ${isDark ? "bg-[#0E0A1A] border-purple-900/50" : "bg-slate-900 text-slate-100 border-slate-800"}`}>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-emerald-300 font-sans">
                    <span className="font-bold flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                      ۲. ساخت فایل APK ریلیز یا دیباگ (برای نصب مستقیم روی گوشی)
                    </span>
                    <button
                      onClick={() => handleCopy("./gradlew assembleRelease\n# یا نسخه تست:\n./gradlew assembleDebug", "cmd_apk")}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] transition cursor-pointer"
                    >
                      {copiedIndex === "cmd_apk" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIndex === "cmd_apk" ? "کپی شد" : "کپی"}</span>
                    </button>
                  </div>
                  <div className="text-emerald-400">$ ./gradlew assembleRelease</div>
                  <div className="text-slate-400 mt-0.5">$ ./gradlew assembleDebug</div>
                  <div className="text-[10px] text-slate-400 mt-1 font-sans">
                    مسیر خروجی: <span className="text-emerald-300 font-mono">app/build/outputs/apk/release/app-release.apk</span>
                  </div>
                </div>

                {/* Step 3: Keystore Generation */}
                <div className={`p-3.5 rounded-2xl border font-mono text-xs ${isDark ? "bg-[#0E0A1A] border-purple-900/50" : "bg-slate-900 text-slate-100 border-slate-800"}`}>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-amber-300 font-sans">
                    <span className="font-bold flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-amber-400" />
                      ۳. ساخت کلید دیجیتال اختصاصی (Keystore Signing)
                    </span>
                    <button
                      onClick={() => handleCopy('keytool -genkey -v -keystore rex-release.keystore -alias rexkey -keyalg RSA -keysize 2048 -validity 10000', "cmd_key")}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] transition cursor-pointer"
                    >
                      {copiedIndex === "cmd_key" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIndex === "cmd_key" ? "کپی شد" : "کپی"}</span>
                    </button>
                  </div>
                  <div className="text-amber-300 text-[11px] break-all">
                    keytool -genkey -v -keystore rex-release.keystore -alias rexkey -keyalg RSA -keysize 2048 -validity 10000
                  </div>
                </div>
              </div>

              {/* GUI in Android Studio */}
              <div className={`p-4 rounded-2xl border text-xs space-y-2 ${isDark ? "bg-[#18132C] border-purple-900/40" : "bg-purple-50/50 border-purple-100"}`}>
                <h4 className="font-bold text-[#7C3AED] dark:text-purple-300 flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  <span>ساخت با محیط گرافیکی Android Studio:</span>
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-purple-200">
                  <li>پروژه زیپ شده را اکسترکت کرده و در Android Studio با گزینه <b>Open</b> باز کنید.</li>
                  <li>از منوی بالا به مسیر <b>Build &gt; Generate Signed Bundle / APK</b> بروید.</li>
                  <li>برای استور گزینه <b>Android App Bundle</b> و برای فایل تستی <b>APK</b> را انتخاب کنید.</li>
                  <li>فایل Keystore را انتخاب کرده و روی <b>Finish</b> بزنید تا خروجی تولید شود.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: GITHUB ACTIONS CI/CD */}
          {activeTab === "github" && (
            <div className="space-y-5 animate-fade-in">
              <div className={`p-4 rounded-2xl border ${isDark ? "bg-amber-950/20 border-amber-800/40 text-amber-200" : "bg-amber-50 border-amber-200 text-amber-900"}`}>
                <div className="flex items-center gap-2 font-bold mb-1">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>بدون نیاز به نصب نرم‌افزار روی کامپیوتر شخصی!</span>
                </div>
                <p className="text-xs leading-relaxed">
                  فایل آماده <code className="px-1 py-0.5 bg-black/20 rounded font-mono">.github/workflows/build-android.yml</code> در مخزن ایجاد شده است. با ارسال کد به گیت‌هاب، سرورهای رایگان GitHub Actions به صورت خودکار هر دو فایل <b>APK</b> و <b>AAB</b> را بیلد کرده و به عنوان فایل دانلودی (Artifact) تحویل می‌دهند.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-black">مراحل فعال‌سازی با ۳ دستور ساده در ترمینال Git:</h4>

                <div className={`p-4 rounded-2xl border font-mono text-xs space-y-2 ${isDark ? "bg-[#0E0A1A] border-purple-900/50 text-emerald-400" : "bg-slate-900 text-emerald-400 border-slate-800"}`}>
                  <div className="flex justify-between items-center text-slate-400 font-sans text-[11px] pb-1 border-b border-white/10">
                    <span>دستورات گیت برای شروع بیلد ابری:</span>
                    <button
                      onClick={() => handleCopy("git add .\ngit commit -m \"Trigger Android APK and AAB build\"\ngit push origin main", "cmd_git")}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] transition cursor-pointer"
                    >
                      {copiedIndex === "cmd_git" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIndex === "cmd_git" ? "کپی" : "کپی دستورات"}</span>
                    </button>
                  </div>
                  <div>$ git add .</div>
                  <div>$ git commit -m "Trigger Android APK and AAB build"</div>
                  <div>$ git push origin main</div>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border text-xs space-y-2.5 ${isDark ? "bg-[#18132C] border-purple-900/40" : "bg-purple-50/50 border-purple-100"}`}>
                <h4 className="font-bold text-[#7C3AED] dark:text-purple-300">نحوه دانلود فایل‌های تولیدشده از GitHub:</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-purple-200">
                  <li>به صفحه ریپازیتوری خود در <b>GitHub</b> بروید.</li>
                  <li>وارد تب <b>Actions</b> در نوار بالای مخزن شوید.</li>
                  <li>روی آخرین اجرای ورک‌فلو با نام <b>Build Android APK and AAB</b> کلیک کنید.</li>
                  <li>در بخش پایینی صفحه (بخش <b>Artifacts</b>)، دو فایل آماده قرار دارند:
                    <ul className="list-disc list-inside pr-4 pt-1 font-mono text-[11px] text-purple-600 dark:text-purple-300">
                      <li><b>rexvpn-release-aab.zip</b> (فایل باندل گوگل پلی)</li>
                      <li><b>rexvpn-debug-apk.zip</b> (فایل نصبی مستقیم APK)</li>
                    </ul>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: CAPACITOR (WEB TO ANDROID) */}
          {activeTab === "capacitor" && (
            <div className="space-y-5 animate-fade-in">
              <p className={`text-xs leading-relaxed ${isDark ? "text-purple-300/80" : "text-slate-600"}`}>
                با ابزار رسمی <b>Capacitor</b>، همین وب‌اپلیکیشن حاضر را مستقیماً به یک پروژه نیتیو اندروید دارای WebView بهینه‌شده تبدیل کنید:
              </p>

              <div className={`p-4 rounded-2xl border font-mono text-xs space-y-2.5 ${isDark ? "bg-[#0E0A1A] border-purple-900/50 text-cyan-400" : "bg-slate-900 text-cyan-400 border-slate-800"}`}>
                <div className="flex justify-between items-center text-slate-400 font-sans text-[11px] pb-1 border-b border-white/10">
                  <span>دستورات تبدیل سریع وب به APK و AAB:</span>
                  <button
                    onClick={() => handleCopy("npm run build\nnpm install @capacitor/core @capacitor/cli @capacitor/android\nnpx cap add android\nnpx cap copy\ncd android && ./gradlew assembleDebug", "cmd_cap")}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] transition cursor-pointer"
                  >
                    {copiedIndex === "cmd_cap" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedIndex === "cmd_cap" ? "کپی" : "کپی"}</span>
                  </button>
                </div>
                <div className="text-slate-300"># ۱. خروجی بیلد وب</div>
                <div>npm run build</div>
                <div className="text-slate-300 mt-2"># ۲. نصب پلاگین‌های Capacitor Android</div>
                <div>npm install @capacitor/core @capacitor/cli @capacitor/android</div>
                <div>npx cap add android</div>
                <div>npx cap sync</div>
                <div className="text-slate-300 mt-2"># ۳. کامپایل مستقیم فایل APK یا AAB</div>
                <div>cd android && ./gradlew assembleDebug</div>
                <div>./gradlew bundleRelease</div>
              </div>
            </div>
          )}

          {/* TAB 4: PWABUILDER (INSTANT WEB APK) */}
          {activeTab === "pwa" && (
            <div className="space-y-5 animate-fade-in">
              <div className={`p-4 rounded-2xl border ${isDark ? "bg-emerald-950/20 border-emerald-800/40 text-emerald-200" : "bg-emerald-50 border-emerald-200 text-emerald-900"}`}>
                <h4 className="text-xs font-black mb-1 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-500" />
                  <span>تولید APK در ۶۰ ثانیه با ابزار رسمی مایکروسافت و گوگل</span>
                </h4>
                <p className="text-xs leading-relaxed">
                  سایت PWABuilder آدرس سرور این برنامه را پردازش کرده و یک فایل APK و AAB استاندارد بر پایه استاندارد TWA (Trusted Web Activity) با امضای دیجیتال تحویل می‌دهد.
                </p>
              </div>

              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${isDark ? "bg-[#18132C] border-purple-900/40" : "bg-purple-50/50 border-purple-100"}`}>
                <div className="space-y-1 text-xs">
                  <span className="font-bold block">آدرس عمومی برنامه:</span>
                  <code className="px-2 py-1 bg-black/20 rounded font-mono text-[11px] text-purple-600 dark:text-purple-300 select-all block">
                    {appUrl}
                  </code>
                </div>

                <a
                  href={`https://www.pwabuilder.com?url=${encodeURIComponent(appUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer shrink-0"
                >
                  <span>باز کردن PWABuilder</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className={`p-4 sm:p-5 border-t flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 ${isDark ? "border-purple-900/40 bg-[#150F28]" : "border-purple-100 bg-[#FAF9FD]"}`}>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-purple-300/80">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>پشتیبانی از Android 8.0 تا Android 15 (API 26 - 35) با معماری تمیز کاتلین</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {onOpenKotlinCode && (
              <button
                onClick={() => {
                  onClose();
                  onOpenKotlinCode();
                }}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer flex-1 sm:flex-initial ${
                  isDark ? "border-purple-800 text-purple-200 hover:bg-[#1E1736]" : "border-purple-200 text-[#7C3AED] hover:bg-purple-50"
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>مشاهده کدهای کاتلین</span>
              </button>
            )}

            <button
              onClick={handleDownloadZip}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black shadow-md shadow-emerald-900/20 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer flex-1 sm:flex-initial"
            >
              <Download className="w-3.5 h-3.5" />
              <span>دانلود سورس ZIP</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
