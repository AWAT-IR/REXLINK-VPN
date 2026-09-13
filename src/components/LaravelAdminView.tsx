import React from "react";
import { AdminDashboardView } from "../admin/AdminDashboardView";
import { Translations } from "../i18n";

interface LaravelAdminViewProps {
  isOpen: boolean;
  onClose: () => void;
  t?: Translations;
  onRefreshData?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: (newTheme: "light" | "dark") => void;
}

export const LaravelAdminView: React.FC<LaravelAdminViewProps> = ({
  isOpen,
  onClose,
  theme = "dark",
  onToggleTheme
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black animate-in fade-in">
      <AdminDashboardView
        theme={theme}
        onToggleTheme={onToggleTheme || (() => {})}
        onSwitchToClient={onClose}
      />
    </div>
  );
};
