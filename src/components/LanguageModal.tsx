import React from "react";
import { X, Check, Globe } from "lucide-react";
import { Translations } from "../i18n";

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: string;
  onSelectLanguage: (lang: string) => void;
  t: Translations;
}

const LANGUAGES = [
  { code: "fa", name: "Persian", nativeName: "فارسی", flag: "🇮🇷" },
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
  { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷" }
];

export const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onSelectLanguage,
  t
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div className="w-full max-w-md bg-[#F4F3F9] sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[85vh] flex flex-col shadow-2xl border border-purple-100/60 overflow-hidden animate-slide-up">
        {/* Top Handle */}
        <div className="w-14 h-1.5 bg-[#DDD6FE] rounded-full mx-auto mb-4 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#7C3AED]" />
            <h2 className="text-xl font-black text-[#1E1B4B] tracking-tight">
              {t.selectLanguage}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-purple-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Languages list */}
        <div className="space-y-2 overflow-y-auto pr-1 flex-1">
          {LANGUAGES.map((lang) => {
            const isSelected = currentLanguage === lang.code;
            return (
              <div
                key={lang.code}
                onClick={() => {
                  onSelectLanguage(lang.code);
                  onClose();
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "bg-[#FAF5FF] border-[#7C3AED] shadow-sm ring-2 ring-[#7C3AED]/20"
                    : "bg-white border-purple-100/80 hover:border-purple-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <span className="text-sm font-bold text-[#1E1B4B] block">
                      {lang.nativeName}
                    </span>
                    <span className="text-xs text-[#8E8A9F]">
                      {lang.name}
                    </span>
                  </div>
                </div>
                {isSelected && <Check className="w-5 h-5 text-[#7C3AED]" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
