export type LanguageCode = "fa" | "en" | "ar" | "tr" | "ru" | "de" | "es" | "zh";

export interface Translations {
  direction: "rtl" | "ltr";
  appName: string;
  appSubtitle: string;
  statusLabel: string;
  connected: string;
  connecting: string;
  disconnected: string;
  shop: string;
  download: string;
  upload: string;
  refresh: string;
  clear: string;
  smartServer: string;
  fastestRouting: string;
  dataUsed: string;
  account: string;
  support: string;
  settings: string;
  telegramChannel: string;
  telegramBot: string;
  liveSupport: string;
  language: string;
  selectLanguage: string;
  protocolSecurity: string;
  protocol: string;
  security: string;
  devConsole: string;
  kotlinCode: string;
  aiArchitect: string;
  telemetry: string;
  selectLocation: string;
  selectLocationDesc: string;
  searchPlaceholder: string;
  all: string;
  smartServerDesc: string;
  ms: string;
  storeTitle: string;
  storeSubtitle: string;
  buyPlan: string;
  activeOrders: string;
  supportTitle: string;
  supportSubtitle: string;
  channelTab: string;
  botTab: string;
  supportTab: string;
  typeMessage: string;
  send: string;
  joinTelegram: string;
  launchBot: string;
  activeTunnelProtocol: string;
  securityGuards: string;
  killSwitch: string;
  killSwitchDesc: string;
  splitTunneling: string;
  splitTunnelingDesc: string;
  autoReconnect: string;
  autoReconnectDesc: string;
  trafficObfuscation: string;
  trafficObfuscationDesc: string;
  antiRoot: string;
  antiRootDesc: string;
  days: string;
  monthly: string;
  unlimited: string;
  connectPrompt: string;
  disconnectPrompt: string;
  login: string;
  register: string;
  quickConnectSub: string;
  rexlinkPortal: string;
  rexlinkSubtitle: string;
  username: string;
  phoneOrEmail: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  referralCode: string;
  subUrlOrToken: string;
  loginBtn: string;
  registerBtn: string;
  fetchSubBtn: string;
  logout: string;
  switchAccount: string;
  syncData: string;
  accountInfo: string;
  subscriptionStatus: string;
  active: string;
  expired: string;
  expireDate: string;
  remainingTraffic: string;
  daysRemaining: string;
  welcomeUser: string;
  loginSuccess: string;
  registerSuccess: string;
  syncSuccess: string;
  noAccount: string;
  hasAccount: string;
  laravelAdmin: string;
  laravelAdminDesc: string;
  adminDashboard: string;
  serverNodes: string;
  usersSubscriptions: string;
  protocolsInbounds: string;
  laravelBackendCode: string;
  liveStats: string;
  openVpnManager: string;
  ciscoManager: string;
  v2rayManager: string;
  wireguardManager: string;
  shadowsocksManager: string;
  addNewNode: string;
  addNewUser: string;
  nodeStatus: string;
  activeTunnels: string;
  bandwidthQuota: string;
  remainingDays: string;
  allowedProtocols: string;
  resetTraffic: string;
  extend30Days: string;
  banUser: string;
  copySubLink: string;
  gateWelcomeTitle: string;
  gateWelcomeDesc: string;
  mustAuthNotice: string;
  testLoginAwat: string;
  testRegisterNew: string;
  scanQrCode: string;
  scanQrCodeDesc: string;
  cameraAccessNeeded: string;
  cameraPermissionPrompt: string;
  scanCameraGuide: string;
  uploadQrImage: string;
  configImportedSuccess: string;
  invalidQrCode: string;
  adminOnly: string;
  theme: string;
  themeMode: string;
  themeDesc: string;
  darkTheme: string;
  lightTheme: string;
  priceToman: string;
  freePrice: string;
}

export const translations: Record<string, Translations> = {
  fa: {
    direction: "rtl",
    appName: "REXVPN",
    appSubtitle: "حساب کاربری حرفه‌ای REXVPN",
    statusLabel: "وضعیت",
    connected: "متصل شد",
    connecting: "در حال اتصال...",
    disconnected: "قطع است",
    shop: "فروشگاه",
    download: "دانلود",
    upload: "آپلود",
    refresh: "بروزرسانی",
    clear: "پاک‌سازی",
    smartServer: "سرور هوشمند",
    fastestRouting: "سریع‌ترین مسیریابی و پینگ خودکار",
    dataUsed: "داده مصرف شده",
    account: "حساب کاربری",
    support: "پشتیبانی",
    settings: "تنظیمات",
    telegramChannel: "کانال تلگرام",
    telegramBot: "ربات تلگرام",
    liveSupport: "پشتیبانی آنلاین",
    language: "زبان (Language)",
    selectLanguage: "انتخاب زبان",
    protocolSecurity: "پروتکل و امنیت",
    protocol: "پروتکل اتصال",
    security: "تنظیمات امنیتی و تونل",
    devConsole: "موتور و کنسول توسعه‌دهنده",
    kotlinCode: "کد کاتلین",
    aiArchitect: "معمار سیستم",
    telemetry: "تله‌متری و لاگ",
    selectLocation: "انتخاب لوکیشن سرور",
    selectLocationDesc: "نودهای پرسرعت ۱۰ گیگابیتی با تاخیر بسیار کم",
    searchPlaceholder: "جستجوی کشور، شهر یا پروتکل...",
    all: "همه",
    smartServerDesc: "بهترین پینگ و پایدارترین اتصال خودکار",
    ms: "میلی‌ثانیه",
    storeTitle: "فروشگاه و خرید اشتراک REXVPN",
    storeSubtitle: "ترافیک پرسرعت و تونل‌های ضد فیلتر با تحویل و فعال‌سازی آنی",
    buyPlan: "خرید و فعال‌سازی آنی",
    activeOrders: "سفارش‌ها و فاکتورها",
    supportTitle: "مرکز پشتیبانی ۲۴/۷ REXVPN",
    supportSubtitle: "پاسخگویی سریع، راهنمای اتصال و کانال اطلاعیه‌ها",
    channelTab: "کانال تلگرام",
    botTab: "ربات تلگرام",
    supportTab: "گفتگوی آنلاین",
    typeMessage: "پیام خود را بنویسید...",
    send: "ارسال",
    joinTelegram: "عضویت در کانال رسمی",
    launchBot: "اجرای ربات هوشمند",
    activeTunnelProtocol: "پروتکل فعال تونل",
    securityGuards: "حفاظت‌های امنیتی و تونل‌ها",
    killSwitch: "سوئیچ قطع اضطراری (Kill Switch)",
    killSwitchDesc: "قطع فوری کل ترافیک اینترنت در صورت قطعی اتصال VPN",
    splitTunneling: "تونل‌بندی تفکیکی (Split Tunneling)",
    splitTunnelingDesc: "امکان عبور برنامه‌های بانکی و داخلی از اینترنت مستقیم",
    autoReconnect: "اتصال مجدد خودکار",
    autoReconnectDesc: "تلاش خودکار برای برقراری مجدد اتصال هنگام افت شبکه",
    trafficObfuscation: "استتار ترافیک (Obfuscation)",
    trafficObfuscationDesc: "مخفی‌سازی بسته‌های داده مشابه ترافیک وب استاندارد HTTPS",
    antiRoot: "ضد شناسایی و فیلترینگ عمیق",
    antiRootDesc: "محافظت در برابر آنالیز DPI فایروال",
    days: "روز",
    monthly: "ماهانه",
    unlimited: "نامحدود",
    connectPrompt: "برای اتصال لمس کنید",
    disconnectPrompt: "برای قطع اتصال لمس کنید",
    login: "ورود به حساب",
    register: "ثبت‌نام کاربر جدید",
    quickConnectSub: "اتصال با لینک سابسکرایب",
    rexlinkPortal: "سامانه هوشمند rexlink.ir",
    rexlinkSubtitle: "همگام‌سازی مستقیم اطلاعات حساب، حجم و تنظیمات",
    username: "نام کاربری",
    phoneOrEmail: "شماره موبایل یا نام‌کاربری",
    phoneNumber: "شماره موبایل",
    email: "ایمیل",
    password: "رمز عبور",
    confirmPassword: "تکرار رمز عبور",
    referralCode: "کد معرف (اختیاری)",
    subUrlOrToken: "لینک سابسکرایب یا توکن rexlink.ir",
    loginBtn: "ورود به حساب REXVPN",
    registerBtn: "ایجاد حساب و فعال‌سازی فوری",
    fetchSubBtn: "دریافت اطلاعات و اتصال به حساب",
    logout: "خروج از حساب",
    switchAccount: "تغییر حساب",
    syncData: "همگام‌سازی از rexlink.ir",
    accountInfo: "مشخصات حساب rexlink.ir",
    subscriptionStatus: "وضعیت اشتراک",
    active: "فعال",
    expired: "منقضی شده",
    expireDate: "تاریخ انقضا",
    remainingTraffic: "حجم باقیمانده",
    daysRemaining: "روز باقیمانده",
    welcomeUser: "خوش آمدید",
    loginSuccess: "ورود با موفقیت انجام شد و اطلاعات حساب همگام گردید.",
    registerSuccess: "حساب کاربری جدید در rexlink.ir ساخته شد و حجم اولیه فعال گردید.",
    syncSuccess: "اطلاعات حساب با سرورهای rexlink.ir همگام‌سازی شد.",
    noAccount: "حساب کاربری ندارید؟ ثبت‌نام کنید",
    hasAccount: "قبلاً ثبت‌نام کرده‌اید؟ وارد شوید",
    laravelAdmin: "پنل مدیریت لاراول (RexAdmin)",
    laravelAdminDesc: "مدیریت جامع سرورها، کاربران و پروتکل‌های OpenVPN, Cisco, V2Ray",
    adminDashboard: "داشبورد مدیریت",
    serverNodes: "نودها و سرورها",
    usersSubscriptions: "کاربران و اشتراک‌ها",
    protocolsInbounds: "مدیریت پروتکل‌ها",
    laravelBackendCode: "معماری و کد لاراول",
    liveStats: "آمار زنده ترافیک",
    openVpnManager: "مدیریت OpenVPN",
    ciscoManager: "مدیریت Cisco AnyConnect (ocserv)",
    v2rayManager: "مدیریت V2Ray / Xray",
    wireguardManager: "مدیریت WireGuard",
    shadowsocksManager: "مدیریت Shadowsocks",
    addNewNode: "افزودن سرور / نود جدید",
    addNewUser: "ایجاد کاربر / اشتراک جدید",
    nodeStatus: "وضعیت نود",
    activeTunnels: "تونل‌های فعال",
    bandwidthQuota: "سقف ترافیک",
    remainingDays: "روزهای باقیمانده",
    allowedProtocols: "پروتکل‌های مجاز",
    resetTraffic: "صفر کردن ترافیک",
    extend30Days: "تمدید ۳۰ روزه",
    banUser: "مسدودسازی کاربر",
    copySubLink: "کپی لینک سابسکرایب",
    gateWelcomeTitle: "به REXVPN خوش آمدید",
    gateWelcomeDesc: "برای دسترسی به سرورها و تونل‌های پرسرعت، ورود یا ثبت‌نام الزامی است.",
    mustAuthNotice: "ورود به حساب یا ثبت‌نام در سامانه rexlink.ir الزامی است.",
    testLoginAwat: "ورود فوری ادمین / کاربر Awat VIP",
    testRegisterNew: "ثبت‌نام آزمایشی سریع",
    scanQrCode: "اسکن بارکد QR",
    scanQrCodeDesc: "اسکن کد QR کانفیگ VPN با دوربین یا تصویر",
    cameraAccessNeeded: "نیاز به دسترسی دوربین",
    cameraPermissionPrompt: "لطفاً دسترسی به دوربین را جهت اسکن کد QR تأیید کنید.",
    scanCameraGuide: "کد QR را درون کادر دوربین قرار دهید تا خودکار اسکن شود.",
    uploadQrImage: "انتخاب تصویر QR از گالری",
    configImportedSuccess: "کانفیگ با موفقیت شناسایی، وارد و فعال شد.",
    invalidQrCode: "کد QR معتبر برای پروتکل‌های VPN یا لینک سابسکرایب یافت نشد.",
    adminOnly: "مخصوص مدیر سیستم (Admin Only)",
    theme: "پوسته و تم ظاهری",
    themeMode: "حالت تاریک / روشن",
    themeDesc: "انتخاب تم تاریک (دارک) یا روشن (لایت)",
    darkTheme: "تم دارک (تاریک)",
    lightTheme: "تم روشن (لایت)",
    priceToman: "تومان",
    freePrice: "رایگان"
  },
  en: {
    direction: "ltr",
    appName: "REXVPN",
    appSubtitle: "REXVPN Pro Account",
    statusLabel: "Status",
    connected: "Connected",
    connecting: "Connecting...",
    disconnected: "Disconnect",
    shop: "Shop",
    download: "Download",
    upload: "Upload",
    refresh: "Refresh",
    clear: "Clear",
    smartServer: "Smart Server",
    fastestRouting: "Fastest routing & auto ping",
    dataUsed: "Data used",
    account: "Account",
    support: "Support",
    settings: "Settings",
    telegramChannel: "Telegram channel",
    telegramBot: "Telegram bot",
    liveSupport: "Support",
    language: "Language",
    selectLanguage: "Select Language",
    protocolSecurity: "Protocol & Security",
    protocol: "Active Tunnel Protocol",
    security: "Security Tunnels & Guards",
    devConsole: "Engine & Developer Console",
    kotlinCode: "Kotlin Code",
    aiArchitect: "AI Architect",
    telemetry: "Telemetry",
    selectLocation: "Select Edge Location",
    selectLocationDesc: "Auto-balancing 10Gbps low-latency nodes",
    searchPlaceholder: "Search country, city, or protocol...",
    all: "ALL",
    smartServerDesc: "Optimal auto routing & lowest latency",
    ms: "ms",
    storeTitle: "REXVPN Pro Store",
    storeSubtitle: "Unlimited bandwidth & high-speed dedicated tunnels",
    buyPlan: "Purchase Plan",
    activeOrders: "Active Subscriptions",
    supportTitle: "REXVPN 24/7 Support",
    supportSubtitle: "Instant assistance, proxy announcements, and direct chat",
    channelTab: "Telegram Channel",
    botTab: "Telegram Bot",
    supportTab: "Live Chat",
    typeMessage: "Type your message...",
    send: "Send",
    joinTelegram: "Join Official Telegram",
    launchBot: "Open Intelligent Bot",
    activeTunnelProtocol: "Active Tunnel Protocol",
    securityGuards: "Security Tunnels & Protections",
    killSwitch: "Emergency Kill Switch",
    killSwitchDesc: "Immediately cuts off internet traffic if VPN disconnects",
    splitTunneling: "Split Tunneling",
    splitTunnelingDesc: "Allows banking and local apps to bypass VPN tunnel",
    autoReconnect: "Auto Reconnect",
    autoReconnectDesc: "Automatically restores connection upon packet drops",
    trafficObfuscation: "Traffic Obfuscation",
    trafficObfuscationDesc: "Camouflages VPN packets as regular HTTPS web traffic",
    antiRoot: "Deep Packet Inspection Shield",
    antiRootDesc: "Shields connection against DPI firewall inspection",
    days: "Days",
    monthly: "Monthly",
    unlimited: "Unlimited",
    connectPrompt: "Tap to Connect",
    disconnectPrompt: "Tap to Disconnect",
    login: "Sign In",
    register: "Create Account",
    quickConnectSub: "Import Subscription Link",
    rexlinkPortal: "rexlink.ir Smart Gateway",
    rexlinkSubtitle: "Sync profile, traffic allowance, and cloud configs",
    username: "Username",
    phoneOrEmail: "Phone or Username",
    phoneNumber: "Phone Number",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    referralCode: "Referral Code (Optional)",
    subUrlOrToken: "rexlink.ir Subscription Link or Token",
    loginBtn: "Sign In to REXVPN",
    registerBtn: "Register & Activate Free 60GB",
    fetchSubBtn: "Sync & Link Subscription",
    logout: "Log Out",
    switchAccount: "Switch Account",
    syncData: "Sync from rexlink.ir",
    accountInfo: "rexlink.ir Account Info",
    subscriptionStatus: "Subscription Status",
    active: "Active",
    expired: "Expired",
    expireDate: "Expiration Date",
    remainingTraffic: "Remaining Bandwidth",
    daysRemaining: "Days Left",
    welcomeUser: "Welcome",
    loginSuccess: "Signed in successfully. Account synchronized.",
    registerSuccess: "Account created on rexlink.ir with initial traffic allocated.",
    syncSuccess: "Synchronized with rexlink.ir cloud cluster.",
    noAccount: "Don't have an account? Sign up",
    hasAccount: "Already registered? Sign in",
    laravelAdmin: "Laravel Admin Panel (RexAdmin)",
    laravelAdminDesc: "Full management for servers, users, and OpenVPN, Cisco, V2Ray protocols",
    adminDashboard: "Admin Dashboard",
    serverNodes: "Nodes & Servers",
    usersSubscriptions: "Users & Subscriptions",
    protocolsInbounds: "Protocols & Inbounds",
    laravelBackendCode: "Laravel Architecture & API",
    liveStats: "Live Traffic & Telemetry",
    openVpnManager: "OpenVPN Manager",
    ciscoManager: "Cisco AnyConnect (ocserv)",
    v2rayManager: "V2Ray / Xray Manager",
    wireguardManager: "WireGuard Manager",
    shadowsocksManager: "Shadowsocks Manager",
    addNewNode: "Add New Server Node",
    addNewUser: "Create User / Subscription",
    nodeStatus: "Node Status",
    activeTunnels: "Active Tunnels",
    bandwidthQuota: "Bandwidth Quota",
    remainingDays: "Days Remaining",
    allowedProtocols: "Allowed Protocols",
    resetTraffic: "Reset Usage",
    extend30Days: "Extend 30 Days",
    banUser: "Suspend User",
    copySubLink: "Copy Sub Link",
    gateWelcomeTitle: "Welcome to REXVPN",
    gateWelcomeDesc: "Sign in or create an account to access high-speed anti-filter servers.",
    mustAuthNotice: "Registration and login on rexlink.ir is required to proceed.",
    testLoginAwat: "Quick Admin Sign-In (Awat VIP)",
    testRegisterNew: "Quick Register Test Account",
    scanQrCode: "Scan QR Code",
    scanQrCodeDesc: "Scan VPN configuration QR code via camera or image",
    cameraAccessNeeded: "Camera Access Required",
    cameraPermissionPrompt: "Please grant camera permission to scan QR codes.",
    scanCameraGuide: "Position QR code within the camera frame to scan automatically.",
    uploadQrImage: "Upload QR Image",
    configImportedSuccess: "Config detected, imported and activated successfully.",
    invalidQrCode: "No valid VPN config or subscription link found in QR code.",
    adminOnly: "Administrator Only",
    theme: "Theme & Appearance",
    themeMode: "Dark / Light Mode",
    themeDesc: "Switch between dark and light themes",
    darkTheme: "Dark Theme",
    lightTheme: "Light Theme",
    priceToman: "Toman",
    freePrice: "Free"
  }
};

export const getTranslation = (lang: string = "fa"): Translations => {
  return translations[lang] || translations.fa;
};
