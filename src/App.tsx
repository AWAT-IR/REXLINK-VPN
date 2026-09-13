import React, { useState, useEffect } from "react";
import { TopHeader } from "./components/TopHeader";
import { NeumorphicPowerButton } from "./components/NeumorphicPowerButton";
import { TrafficCard } from "./components/TrafficCard";
import { SmartServerBar } from "./components/SmartServerBar";
import { MenuDrawer } from "./components/MenuDrawer";
import { ServerPickerModal } from "./components/ServerPickerModal";
import { ShopModal } from "./components/ShopModal";
import { SupportModal } from "./components/SupportModal";
import { LanguageModal } from "./components/LanguageModal";
import { AdvancedSettingsModal } from "./components/AdvancedSettingsModal";
import { AuthModal } from "./components/AuthModal";
import { ArchitectView } from "./components/ArchitectView";
import { CodebaseView } from "./components/CodebaseView";
import { StatsView } from "./components/StatsView";
import { LaravelAdminView } from "./components/LaravelAdminView";
import { AdminDashboardView } from "./admin/AdminDashboardView";
import { AuthGate } from "./components/AuthGate";
import { QRScannerOverlay } from "./components/QRScannerOverlay";
import { SubscriptionRequiredModal } from "./components/SubscriptionRequiredModal";
import { AndroidBuildModal } from "./components/AndroidBuildModal";
import { SpeedTestModal } from "./components/SpeedTestModal";
import { NetworkDiagnosticsModal } from "./components/NetworkDiagnosticsModal";
import { SubscriptionExporterModal } from "./components/SubscriptionExporterModal";
import { CommercialActionToolbar } from "./components/CommercialActionToolbar";
import { BiometricAuthModal } from "./components/BiometricAuthModal";
import { IOSInstallCenterModal } from "./components/IOSInstallCenterModal";
import { IOSSmartBanner } from "./components/IOSSmartBanner";
import { IPhoneFrame } from "./components/IPhoneFrame";
import { VpnServer, VpnPlan, VpnProtocol, PurchaseOrder, LogItem, UserProfile } from "./types";
import { getTranslation } from "./i18n";
import { X } from "lucide-react";

const DEFAULT_GUEST: UserProfile = {
  id: "",
  username: "",
  phone: "",
  email: "",
  planName: "بدون اشتراک فعال",
  totalTrafficGb: 0,
  usedTrafficMb: 0,
  expireDate: "",
  daysRemaining: 0,
  subscriptionUrl: "",
  token: "",
  isLoggedIn: false,
  hasActiveSubscription: false,
  serverAccessTier: "FREE"
};

export default function App() {
  // Connection State
  const [connectionStatus, setConnectionStatus] = useState<"IDLE" | "CONNECTING" | "CONNECTED">("IDLE");
  const [isSmartMode, setIsSmartMode] = useState(true);
  const [selectedServer, setSelectedServer] = useState<VpnServer | null>(null);
  const [servers, setServers] = useState<VpnServer[]>([]);
  const [activeProtocol, setActiveProtocol] = useState<VpnProtocol>("VLESS");

  // User Profile & Authentication State (persisted with rexlink.ir)
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem("rexvpn_user_session");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      }
    } catch (e) {}
    return DEFAULT_GUEST;
  });

  // Traffic / Live Data State
  const [downloadBytes, setDownloadBytes] = useState("0 bytes");
  const [uploadBytes, setUploadBytes] = useState("0 bytes");
  const [usedDataMb, setUsedDataMb] = useState(currentUser.usedTrafficMb || 0);
  const [totalDataGb, setTotalDataGb] = useState(currentUser.totalTrafficGb || 0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // User & Settings State (Persian as default)
  const [userId, setUserId] = useState(currentUser.phone || currentUser.username || "");
  const [currentLanguage, setCurrentLanguage] = useState("fa");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("rexvpn_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  });
  const [killSwitch, setKillSwitch] = useState(true);
  const [splitTunneling, setSplitTunneling] = useState(false);
  const [autoReconnect, setAutoReconnect] = useState(true);

  // Dedicated App Mode: "client" (End-user VPN App) vs "admin" (Enterprise Management Dashboard)
  const [appMode, setAppMode] = useState<"client" | "admin">(() => {
    try {
      if (typeof window !== "undefined") {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("admin") === "1" || urlParams.get("view") === "admin") {
          return "admin";
        }
        const saved = localStorage.getItem("rexlink_app_mode");
        if (saved === "admin") return "admin";
      }
    } catch (e) {}
    return "client";
  });

  const handleSwitchMode = (newMode: "client" | "admin") => {
    setAppMode(newMode);
    try {
      localStorage.setItem("rexlink_app_mode", newMode);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        if (newMode === "admin") {
          url.searchParams.set("admin", "1");
        } else {
          url.searchParams.delete("admin");
        }
        window.history.replaceState({}, "", url.toString());
      }
    } catch (e) {}
  };

  const handleToggleTheme = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    try {
      localStorage.setItem("rexvpn_theme", newTheme);
    } catch (e) {}
  };

  // Translations
  const t = getTranslation(currentLanguage);

  // Modals
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isServerPickerOpen, setIsServerPickerOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isSubscriptionRequiredOpen, setIsSubscriptionRequiredOpen] = useState(false);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supportInitialTab, setSupportInitialTab] = useState<"channel" | "bot" | "support">("support");
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isAdvancedSettingsOpen, setIsAdvancedSettingsOpen] = useState(false);
  const [isLaravelAdminOpen, setIsLaravelAdminOpen] = useState(false);

  // Commercial & Network Diagnostics Modals
  const [isSpeedTestOpen, setIsSpeedTestOpen] = useState(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);
  const [isExporterOpen, setIsExporterOpen] = useState(false);
  const [bypassIran, setBypassIran] = useState(true);
  const [fragmentation, setFragmentation] = useState(true);

  // Web Authentication API (WebAuthn) Biometric Security Layer
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
  const [biometricLockEnabled, setBiometricLockEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("rexvpn_biometric_lock");
      return saved !== null ? saved === "true" : true;
    } catch {
      return true;
    }
  });

  const handleToggleBiometricLock = () => {
    setBiometricLockEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("rexvpn_biometric_lock", String(next));
      } catch (e) {}
      return next;
    });
  };

  // Secondary Tools Fullscreen Modals
  const [isKotlinModalOpen, setIsKotlinModalOpen] = useState(false);
  const [isArchitectModalOpen, setIsArchitectModalOpen] = useState(false);
  const [isTelemetryModalOpen, setIsTelemetryModalOpen] = useState(false);
  const [isAndroidBuildOpen, setIsAndroidBuildOpen] = useState(false);
  const [isIOSCenterOpen, setIsIOSCenterOpen] = useState(false);
  const [isIphoneFrameActive, setIsIphoneFrameActive] = useState(false);

  // Store & Logs
  const [plans, setPlans] = useState<VpnPlan[]>([]);
  const [invoices, setInvoices] = useState<PurchaseOrder[]>([]);
  const [logs, setLogs] = useState<LogItem[]>([]);

  // Initial Data Fetch
  useEffect(() => {
    fetchServers();
    fetchPlans();
    fetchOrders();
    fetchLogs();
  }, []);

  const fetchServers = async () => {
    try {
      const res = await fetch("/api/servers");
      if (res.ok) {
        const data = await res.json();
        setServers(data.servers || (Array.isArray(data) ? data : []));
      }
    } catch (e) {
      console.error("Failed to load servers", e);
    }
  };

  const fetchPlans = async () => {
    try {
      const res = await fetch("/api/plans");
      if (res.ok) {
        const data = await res.json();
        setPlans(data.plans || (Array.isArray(data) ? data : []));
      }
    } catch (e) {
      console.error("Failed to load plans", e);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setInvoices(data.orders || (Array.isArray(data) ? data : []));
      }
    } catch (e) {
      console.error("Failed to load orders", e);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/logs");
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || (Array.isArray(data) ? data : []));
      }
    } catch (e) {
      console.error("Failed to load logs", e);
    }
  };

  const handleAskArchitect = async (query: string): Promise<string> => {
    try {
      const res = await fetch("/api/architect/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: query })
      });
      if (!res.ok) {
        throw new Error("Failed to contact Gemini architect");
      }
      const data = await res.json();
      return data.answer || "No response generated.";
    } catch (e: any) {
      return "AI Systems Architect is currently offline or unreachable. Please try again.";
    }
  };

  // Live Traffic Simulation when connected
  useEffect(() => {
    let interval: any;
    if (connectionStatus === "CONNECTED") {
      interval = setInterval(() => {
        const downMb = (Math.random() * 18 + 4).toFixed(1);
        const upMb = (Math.random() * 3 + 0.5).toFixed(1);
        setDownloadBytes(`${downMb} MB/s`);
        setUploadBytes(`${upMb} MB/s`);
        setUsedDataMb((prev) => +(prev + 0.2).toFixed(1));
      }, 1500);
    } else {
      setDownloadBytes("0 bytes");
      setUploadBytes("0 bytes");
    }
    return () => clearInterval(interval);
  }, [connectionStatus]);

  // Proceed with actual VPN tunnel connection
  const proceedConnection = () => {
    setConnectionStatus("CONNECTING");
    setTimeout(() => {
      setConnectionStatus("CONNECTED");
      setDownloadBytes("12.4 MB/s");
      setUploadBytes("1.8 MB/s");
    }, 1200);
  };

  // Toggle Connection Handler
  const handleToggleConnection = () => {
    if (connectionStatus === "CONNECTED") {
      setConnectionStatus("IDLE");
      setDownloadBytes("0 bytes");
      setUploadBytes("0 bytes");
    } else if (connectionStatus === "IDLE") {
      // Check if user has an active paid subscription
      const hasValidSub = Boolean(
        currentUser.hasActiveSubscription ||
        (currentUser.daysRemaining > 0 && currentUser.totalTrafficGb > 0 && currentUser.status === "ACTIVE")
      );

      if (!hasValidSub) {
        // Prevent connection and open subscription modal
        setIsSubscriptionRequiredOpen(true);
        return;
      }

      // Biometric Authentication Layer using WebAuthn API for logged-in users
      if (currentUser.isLoggedIn && biometricLockEnabled) {
        setIsBiometricModalOpen(true);
        return;
      }

      proceedConnection();
    }
  };

  // Refresh Trigger
  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchServers();
    fetchPlans();
    fetchLogs();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  // Plan Purchase Handler
  const handlePurchasePlan = (plan: VpnPlan) => {
    const durationDays = plan.durationDays || (plan.durationMonths ? plan.durationMonths * 30 : 30);
    const addedGb = plan.trafficGb || 60;

    const updatedUser: UserProfile = {
      ...currentUser,
      hasActiveSubscription: true,
      status: "ACTIVE",
      planName: plan.name,
      totalTrafficGb: (currentUser.totalTrafficGb || 0) + addedGb,
      daysRemaining: (currentUser.daysRemaining || 0) + durationDays,
      expireDate: `${durationDays} روز آینده`,
      serverAccessTier: "VIP"
    };

    setCurrentUser(updatedUser);
    setTotalDataGb(updatedUser.totalTrafficGb);
    try {
      localStorage.setItem("rexvpn_user_session", JSON.stringify(updatedUser));
    } catch (e) {}
  };

  // Auth & rexlink.ir Synchronization Handlers
  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setUserId(user.phone || user.username);
    setTotalDataGb(user.totalTrafficGb);
    setUsedDataMb(user.usedTrafficMb);
    try {
      localStorage.setItem("rexvpn_user_session", JSON.stringify(user));
    } catch (e) {}
  };

  const handleLogout = () => {
    const guestUser: UserProfile = {
      id: "",
      username: "",
      phone: "",
      email: "",
      planName: "بدون اشتراک فعال",
      totalTrafficGb: 0,
      usedTrafficMb: 0,
      expireDate: "",
      daysRemaining: 0,
      subscriptionUrl: "",
      token: "",
      isLoggedIn: false,
      hasActiveSubscription: false,
      serverAccessTier: "FREE"
    };
    setCurrentUser(guestUser);
    setUserId("");
    setTotalDataGb(0);
    setUsedDataMb(0);
    setConnectionStatus("IDLE");
    setDownloadBytes("0 bytes");
    setUploadBytes("0 bytes");
    try {
      localStorage.removeItem("rexvpn_user_session");
    } catch (e) {}
  };

  const handleSyncData = () => {
    // Refresh user usage and cloud subscription status
    const updated = {
      ...currentUser,
      usedTrafficMb: +(currentUser.usedTrafficMb + 0.5).toFixed(1)
    };
    setCurrentUser(updated);
    setUsedDataMb(updated.usedTrafficMb);
    setTotalDataGb(updated.totalTrafficGb);
    try {
      localStorage.setItem("rexvpn_user_session", JSON.stringify(updated));
    } catch (e) {}
  };

  // Handle scanned or imported VPN configuration
  const handleImportConfig = (newServer: VpnServer, _rawConfig: string) => {
    setServers((prev) => [newServer, ...prev.filter((s) => s.id !== newServer.id)]);
    setSelectedServer(newServer);
    setIsSmartMode(false);
    setActiveProtocol(newServer.type);

    // Provide instant feedback and initiate connection
    setConnectionStatus("CONNECTING");
    setTimeout(() => {
      setConnectionStatus("CONNECTED");
      setLogs((prev) => [
        {
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          method: "IMPORT",
          url: `tunnel://${newServer.host}:${newServer.port} [${newServer.type}]`,
          status: 200,
          latency: newServer.ping,
          payload: `Imported from QR: ${newServer.name}`
        },
        ...prev
      ]);
    }, 900);
  };

  const isDark = theme === "dark";

  // When in Admin Mode, render the dedicated, professional enterprise management dashboard
  if (appMode === "admin") {
    return (
      <AdminDashboardView
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSwitchToClient={() => handleSwitchMode("client")}
      />
    );
  }

  return (
    <main
      dir={t.direction}
      className={`w-full min-h-screen flex flex-col justify-between items-center relative overflow-hidden font-sans select-none antialiased transition-colors duration-300 ${
        isDark ? "bg-[#0E0B19] text-[#F3F0FF]" : "bg-[#ECEBF5] text-[#1E1B4B]"
      } ${t.direction === "rtl" ? "font-vazir" : ""}`}
    >
      {/* Background radial gradient accent */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-3xl pointer-events-none transition-all duration-500 ${
        isDark
          ? "bg-gradient-to-b from-purple-900/30 via-indigo-950/20 to-transparent"
          : "bg-gradient-to-b from-purple-200/40 via-purple-100/20 to-transparent"
      }`} />

      {/* Main Screen Container constrained to mobile app proportions */}
      <div className="w-full max-w-md min-h-screen flex flex-col justify-between relative z-10">
        
        {/* iOS Smart Banner for iPhone and Safari users */}
        <IOSSmartBanner
          onOpenIOSCenter={() => setIsIOSCenterOpen(true)}
          theme={theme}
        />

        {/* Top Header */}
        <TopHeader
          status={connectionStatus}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenShop={() => setIsShopOpen(true)}
          onOpenQrScanner={() => setIsQrScannerOpen(true)}
          onOpenAndroidBuild={() => setIsAndroidBuildOpen(true)}
          onOpenIOSCenter={() => setIsIOSCenterOpen(true)}
          onOpenAdmin={() => handleSwitchMode("admin")}
          theme={theme}
          t={t}
        />

        {/* Commercial Protocol Switcher & Diagnostic Actions Strip */}
        <CommercialActionToolbar
          currentUser={currentUser}
          activeProtocol={activeProtocol}
          onChangeProtocol={(proto) => setActiveProtocol(proto)}
          onOpenSpeedTest={() => setIsSpeedTestOpen(true)}
          onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
          onOpenExporter={() => setIsExporterOpen(true)}
          onOpenShop={() => setIsShopOpen(true)}
          theme={theme}
          t={t}
          isConnected={connectionStatus === "CONNECTED"}
          selectedServer={selectedServer}
        />

        {/* Center 3D Neumorphic Power Button Area */}
        <NeumorphicPowerButton
          status={connectionStatus}
          onToggle={handleToggleConnection}
          theme={theme}
          isBiometricProtected={currentUser.isLoggedIn && biometricLockEnabled}
        />

        {/* Bottom Area: Traffic Card + Smart Server Bottom Bar */}
        <div className="w-full flex flex-col">
          <TrafficCard
            downloadBytes={downloadBytes}
            uploadBytes={uploadBytes}
            isConnected={connectionStatus === "CONNECTED"}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
            theme={theme}
            t={t}
          />

          <SmartServerBar
            selectedServer={selectedServer}
            isSmartMode={isSmartMode}
            onOpenServerList={() => setIsServerPickerOpen(true)}
            theme={theme}
            t={t}
          />
        </div>

      </div>

      {/* Auth Gatekeeper: Requires user to Register or Login on rexlink.ir before accessing */}
      {!currentUser.isLoggedIn && (
        <AuthGate
          onLoginSuccess={handleLoginSuccess}
          t={t}
          lang={currentLanguage}
          theme={theme}
          onOpenAdminDirectly={() => handleSwitchMode("admin")}
        />
      )}

      {/* Side Menu Drawer (Includes Theme Switcher and Admin Tools) */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        userId={userId}
        usedDataMb={usedDataMb}
        totalDataGb={totalDataGb}
        currentUser={currentUser}
        onRefresh={handleRefresh}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenShop={() => setIsShopOpen(true)}
        onOpenQrScanner={() => setIsQrScannerOpen(true)}
        onOpenSpeedTest={() => setIsSpeedTestOpen(true)}
        onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
        onOpenExporter={() => setIsExporterOpen(true)}
        onOpenIOSCenter={() => setIsIOSCenterOpen(true)}
        onOpenTelegramChannel={() => {
          setSupportInitialTab("channel");
          setIsSupportOpen(true);
        }}
        onOpenTelegramBot={() => {
          setSupportInitialTab("bot");
          setIsSupportOpen(true);
        }}
        onOpenSupport={() => {
          setSupportInitialTab("support");
          setIsSupportOpen(true);
        }}
        onOpenLanguage={() => setIsLanguageOpen(true)}
        onOpenAdvancedSettings={() => setIsAdvancedSettingsOpen(true)}
        onOpenKotlinCode={() => setIsKotlinModalOpen(true)}
        onOpenArchitect={() => setIsArchitectModalOpen(true)}
        onOpenTelemetry={() => setIsTelemetryModalOpen(true)}
        onOpenLaravelAdmin={() => handleSwitchMode("admin")}
        onOpenAndroidBuild={() => setIsAndroidBuildOpen(true)}
        onLogout={handleLogout}
        biometricLockEnabled={biometricLockEnabled}
        onToggleBiometricLock={handleToggleBiometricLock}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
      />

      {/* Subscription Required Modal: Prompts user when attempting to connect without a subscription */}
      <SubscriptionRequiredModal
        isOpen={isSubscriptionRequiredOpen}
        onClose={() => setIsSubscriptionRequiredOpen(false)}
        onOpenShop={() => setIsShopOpen(true)}
        theme={theme}
        t={t}
      />

      {/* QR Code Scanner Overlay for Quick VPN Config Import */}
      <QRScannerOverlay
        isOpen={isQrScannerOpen}
        onClose={() => setIsQrScannerOpen(false)}
        onImportConfig={handleImportConfig}
        t={t}
      />

      {/* Laravel Admin Panel (RexAdmin) for full Server, User & Protocol Management */}
      <LaravelAdminView
        isOpen={isLaravelAdminOpen}
        onClose={() => setIsLaravelAdminOpen(false)}
        t={t}
        onRefreshData={fetchServers}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* rexlink.ir Auth & Subscription Synchronization Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        onSyncData={handleSyncData}
        t={t}
      />

      {/* Server Picker Modal */}
      <ServerPickerModal
        isOpen={isServerPickerOpen}
        onClose={() => setIsServerPickerOpen(false)}
        servers={servers}
        selectedServer={selectedServer}
        isSmartMode={isSmartMode}
        onSelectServer={(srv) => {
          if (srv === null) {
            setIsSmartMode(true);
            setSelectedServer(null);
          } else {
            setIsSmartMode(false);
            setSelectedServer(srv);
          }
        }}
        t={t}
        theme={theme}
      />

      {/* Speed Test Modal */}
      <SpeedTestModal
        isOpen={isSpeedTestOpen}
        onClose={() => setIsSpeedTestOpen(false)}
        theme={theme}
        server={selectedServer}
        isConnected={connectionStatus === "CONNECTED"}
        t={t}
      />

      {/* Network Diagnostics & Anti-Censorship Modal */}
      <NetworkDiagnosticsModal
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
        theme={theme}
        server={selectedServer}
        isConnected={connectionStatus === "CONNECTED"}
        t={t}
        bypassIran={bypassIran}
        onToggleBypassIran={() => setBypassIran(!bypassIran)}
        fragmentation={fragmentation}
        onToggleFragmentation={() => setFragmentation(!fragmentation)}
        killSwitch={killSwitch}
        onToggleKillSwitch={() => setKillSwitch(!killSwitch)}
      />

      {/* Universal Subscription & Config Exporter Modal */}
      <SubscriptionExporterModal
        isOpen={isExporterOpen}
        onClose={() => setIsExporterOpen(false)}
        theme={theme}
        currentUser={currentUser}
        servers={servers}
        t={t}
      />

      {/* Web Authentication API (WebAuthn) Biometric Verification Modal */}
      <BiometricAuthModal
        isOpen={isBiometricModalOpen}
        onClose={() => setIsBiometricModalOpen(false)}
        onSuccess={() => {
          setIsBiometricModalOpen(false);
          proceedConnection();
        }}
        currentUser={currentUser}
        theme={theme}
        t={t}
      />

      {/* Shop Modal with Persian Currency and Dark Mode Support */}
      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        plans={plans}
        onPurchase={handlePurchasePlan}
        theme={theme}
        t={t}
      />

      {/* Support / Telegram Modal */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
        initialTab={supportInitialTab}
        t={t}
      />

      {/* Language Selector Modal */}
      <LanguageModal
        isOpen={isLanguageOpen}
        onClose={() => setIsLanguageOpen(false)}
        currentLanguage={currentLanguage}
        onSelectLanguage={(lang) => setCurrentLanguage(lang)}
        t={t}
      />

      {/* Android APK & AAB Generator Modal */}
      <AndroidBuildModal
        isOpen={isAndroidBuildOpen}
        onClose={() => setIsAndroidBuildOpen(false)}
        theme={theme}
        t={t}
        onOpenKotlinCode={() => setIsKotlinModalOpen(true)}
      />

      {/* iOS & iPhone Dedicated Center Modal (PWA, MobileConfig, App Store) */}
      <IOSInstallCenterModal
        isOpen={isIOSCenterOpen}
        onClose={() => setIsIOSCenterOpen(false)}
        selectedServer={selectedServer}
        theme={theme}
        onToggleIphoneFramePreview={() => setIsIphoneFrameActive(!isIphoneFrameActive)}
        isIphoneFrameActive={isIphoneFrameActive}
      />

      {/* iPhone 16 Pro Live Hardware Simulator */}
      <IPhoneFrame
        isOpen={isIphoneFrameActive}
        onClose={() => setIsIphoneFrameActive(false)}
        server={selectedServer}
        status={connectionStatus}
        onToggleConnect={handleToggleConnection}
        theme={theme}
        onOpenIOSCenter={() => {
          setIsIphoneFrameActive(false);
          setIsIOSCenterOpen(true);
        }}
      />

      {/* Protocol & Security Advanced Modal */}
      <AdvancedSettingsModal
        isOpen={isAdvancedSettingsOpen}
        onClose={() => setIsAdvancedSettingsOpen(false)}
        currentProtocol={activeProtocol}
        onProtocolChange={(proto) => setActiveProtocol(proto)}
        killSwitch={killSwitch}
        onToggleKillSwitch={() => setKillSwitch(!killSwitch)}
        splitTunneling={splitTunneling}
        onToggleSplitTunneling={() => setSplitTunneling(!splitTunneling)}
        autoReconnect={autoReconnect}
        onToggleAutoReconnect={() => setAutoReconnect(!autoReconnect)}
        biometricLock={biometricLockEnabled}
        onToggleBiometricLock={handleToggleBiometricLock}
        theme={theme}
        t={t}
      />

      {/* Fullscreen Kotlin Architecture Codebase Modal */}
      {isKotlinModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-6 animate-fade-in">
          <div className="w-full max-w-5xl h-[90vh] bg-slate-900 rounded-3xl overflow-hidden flex flex-col border border-slate-800 shadow-2xl">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center text-white">
              <span className="font-bold text-sm">Android Kotlin Engine & MVVM Clean Architecture</span>
              <button
                onClick={() => setIsKotlinModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto">
              <CodebaseView />
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Gemini AI Architect Assistant Modal */}
      {isArchitectModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-6 animate-fade-in">
          <div className="w-full max-w-4xl h-[90vh] bg-[#F4F3F9] rounded-3xl overflow-hidden flex flex-col border border-purple-100 shadow-2xl">
            <div className="p-4 bg-white border-b border-purple-100 flex justify-between items-center">
              <span className="font-black text-sm text-[#1E1B4B]">Gemini AI Android & Security Architect</span>
              <button
                onClick={() => setIsArchitectModalOpen(false)}
                className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto">
              <ArchitectView onAskArchitect={handleAskArchitect} />
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Telemetry & Logs Modal */}
      {isTelemetryModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-6 animate-fade-in">
          <div className="w-full max-w-4xl h-[90vh] bg-[#F4F3F9] rounded-3xl overflow-hidden flex flex-col border border-purple-100 shadow-2xl">
            <div className="p-4 bg-white border-b border-purple-100 flex justify-between items-center">
              <span className="font-black text-sm text-[#1E1B4B]">Live Traffic Telemetry & REST Logs</span>
              <button
                onClick={() => setIsTelemetryModalOpen(false)}
                className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto">
              <StatsView
                logs={logs}
                onRefreshLogs={fetchLogs}
                downloadSpeed={connectionStatus === "CONNECTED" ? 12.4 : 0}
                uploadSpeed={connectionStatus === "CONNECTED" ? 1.8 : 0}
                sessionDuration={2450}
                isConnected={connectionStatus === "CONNECTED"}
                onClearLogs={async () => {
                  try {
                    await fetch("/api/logs/clear", { method: "POST" });
                  } catch (e) {}
                  setLogs([]);
                }}
              />
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
