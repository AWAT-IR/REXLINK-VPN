import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import JSZip from "jszip";
import { KOTLIN_CODEBASE } from "./src/data/kotlinCodebase";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

if (process.env.NODE_ENV === "production") {
  app.use("/api/admin", (_req, res) => {
    res.status(503).json({
      error: "Admin API is unavailable until server-side admin authentication is configured."
    });
  });
}

// In-Memory Database State
const USERS = [
  {
    email: "Info.Awat@gmail.com",
    name: "Awat Android Arch",
    authorized: true,
    jwtToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_token_awat",
    subscriptionStatus: "VIP Premium",
    expirationDate: "2027-06-03"
  }
];

let ACTIVE_SESSION: any = null;

// Built-in initial server lists with OpenVPN, Cisco AnyConnect, and V2Ray protocols
let SERVERS = [
  {
    id: "srv_de_ovpn",
    name: "Frankfurt Turbo (OpenVPN UDP)",
    country: "آلمان - فرانکفورت",
    countryCode: "DE",
    flag: "🇩🇪",
    host: "fra-ovpn.rexlink.ir",
    port: 1194,
    type: "OpenVPN",
    ping: 72,
    load: 34,
    isPremium: true,
    isVip: true,
    isEnabled: true,
    protocolDetail: "proto: udp, cipher: AES-256-GCM, auth: SHA256, ca: rex-ca-bundle-2026, compression: lz4"
  },
  {
    id: "srv_jp_cisco",
    name: "Tokyo Edge (Cisco AnyConnect)",
    country: "ژاپن - توکیو",
    countryCode: "JP",
    flag: "🇯🇵",
    host: "hnd-cisco.rexlink.ir",
    port: 443,
    type: "CiscoAnyConnect",
    ping: 195,
    load: 48,
    isPremium: true,
    isVip: true,
    isEnabled: true,
    protocolDetail: "gateway: hnd-cisco.rexlink.ir:443, dtls: 443/udp, group: VIP_ULTRA, auth: RADIUS_PAM"
  },
  {
    id: "srv_nl_vless",
    name: "Amsterdam Super (VLESS Reality)",
    country: "هلند - آمستردام",
    countryCode: "NL",
    flag: "🇳🇱",
    host: "ams-v2.rexlink.ir",
    port: 443,
    type: "VLESS",
    ping: 84,
    load: 22,
    isPremium: true,
    isVip: false,
    isEnabled: true,
    protocolDetail: "id: 8532c58a-6b83-4903-b0ee-e27efadfb2bb, security: reality, sni: yahoo.com, flow: xtls-rprx-vision"
  },
  {
    id: "srv_fi_cisco",
    name: "Helsinki Shield (Cisco AnyConnect)",
    country: "فنلاند - هلسینکی",
    countryCode: "FI",
    flag: "🇫🇮",
    host: "hel-cisco.rexlink.ir",
    port: 8443,
    type: "CiscoAnyConnect",
    ping: 98,
    load: 18,
    isPremium: true,
    isVip: true,
    isEnabled: true,
    protocolDetail: "gateway: hel-cisco.rexlink.ir:8443, dtls: enabled, cert: rexlink-root-2026"
  },
  {
    id: "srv_uk_ovpn",
    name: "London Fast-Tunnel (OpenVPN TCP)",
    country: "انگلستان - لندن",
    countryCode: "GB",
    flag: "🇬🇧",
    host: "lon-ovpn.rexlink.ir",
    port: 443,
    type: "OpenVPN",
    ping: 92,
    load: 41,
    isPremium: false,
    isVip: false,
    isEnabled: true,
    protocolDetail: "proto: tcp, cipher: CHACHA20-POLY1305, auth: SHA512, tls-crypt: enabled"
  },
  {
    id: "srv_us_01",
    name: "US Secure Gate (VMess WS)",
    country: "ایالات متحده - نیویورک",
    countryCode: "US",
    flag: "🇺🇸",
    host: "ny3.rexlink.ir",
    port: 443,
    type: "VMess",
    ping: 142,
    load: 65,
    isPremium: false,
    isEnabled: true,
    protocolDetail: "id: 8532c58a-6b83-4903-b0ee-e27efadfb2bb, alterId: 0, security: auto, network: ws, path: /graphql"
  },
  {
    id: "srv_tr_trojan",
    name: "Istanbul Ultra (Trojan-GFW)",
    country: "ترکیه - استانبول",
    countryCode: "TR",
    flag: "🇹🇷",
    host: "ist-trojan.rexlink.ir",
    port: 443,
    type: "Trojan",
    ping: 48,
    load: 29,
    isPremium: true,
    isEnabled: true,
    protocolDetail: "password: passwordIstanbul99, sni: ist-trojan.rexlink.ir, allowInsecure: false"
  },
  {
    id: "srv_nl_wg",
    name: "Amsterdam Guard (WireGuard)",
    country: "هلند - آمستردام",
    countryCode: "NL",
    flag: "🇳🇱",
    host: "ams-wg.rexlink.ir",
    port: 51820,
    type: "WireGuard",
    ping: 88,
    load: 15,
    isPremium: true,
    isEnabled: true,
    protocolDetail: "publicKey: mQ7vDIn+s8WNy8AUnM99An4YUX9YV=, address: 10.0.0.2/24, dns: 1.1.1.1, mtu: 1420"
  },
  {
    id: "srv_de_ss",
    name: "Frankfurt Core (Shadowsocks 2022)",
    country: "آلمان - فرانکفورت",
    countryCode: "DE",
    flag: "🇩🇪",
    host: "fra-ss.rexlink.ir",
    port: 8388,
    type: "Shadowsocks",
    ping: 110,
    load: 50,
    isPremium: false,
    isEnabled: true,
    protocolDetail: "method: 2022-blake3-aes-128-gcm, password: securePasswordFrankfurt, plugin: obfs-local"
  }
];

let INVOICES = [
  {
    id: "inv_1",
    planName: "Trial Activation Plan",
    amount: 0.00,
    purchaseDate: "2026-06-01",
    expirationDate: "2026-06-08",
    paymentMethod: "Apple Pay Token",
    status: "Completed",
    invoiceNumber: "INV-2026-0001"
  }
];

const SUBSCRIPTION_PLANS = [
  {
    id: "plan_trial",
    name: "اشتراک ۷ روزه تستی",
    price: 0,
    durationMonths: 0.25,
    durationDays: 7,
    trafficGb: 5,
    deviceLimit: 1,
    isPopular: false,
    features: [
      "ترافیک ۵ گیگابایت رایگان",
      "دسترسی به سرورهای تست",
      "بدون نیاز به کارت بانکی",
      "فعال‌سازی فوری"
    ]
  },
  {
    id: "plan_monthly",
    name: "پلن ۳۰ روزه استاندارد",
    price: 49000,
    durationMonths: 1,
    durationDays: 30,
    trafficGb: 30,
    deviceLimit: 2,
    isPopular: false,
    features: [
      "ترافیک ۳۰ گیگابایت پرسرعت",
      "پشتیبانی از تمام پروتکل‌های V2Ray، Cisco و WireGuard",
      "۲ کاربر همزمان",
      "پشتیبانی آنلاین ۲۴ ساعته"
    ]
  },
  {
    id: "plan_quarterly",
    name: "پلن ۳ ماهه ویژه VIP (پرفروش‌ترین)",
    price: 129000,
    durationMonths: 3,
    durationDays: 90,
    trafficGb: 60,
    deviceLimit: 3,
    isPopular: true,
    features: [
      "ترافیک ۶۰ گیگابایت VIP",
      "اولویت پینگ پایین مخصوص بازی و استریم",
      "۳ کاربر همزمان",
      "آی‌پی تمیز و ضد فیلتر"
    ]
  },
  {
    id: "plan_yearly",
    name: "پلن ۱ ساله نامحدود طلایی",
    price: 349000,
    durationMonths: 12,
    durationDays: 365,
    trafficGb: 150,
    deviceLimit: 5,
    isPopular: false,
    features: [
      "ترافیک ۱۵۰ گیگابایت سالانه",
      "دسترسی VIP به سرورهای اختصاصی فرانسه، آلمان و فنلاند",
      "۵ کاربر همزمان",
      "ضمانت اتصال پایدار و بدون قطعی"
    ]
  }
];

// Remote Admin Settings State
let ADMIN_SYSTEM_CONFIG = {
  maintenanceMode: false,
  forceUpdateVersion: "1.0.0",
  currentAppVersion: "1.0.0",
  pushNotificationTitle: "Secure Protocol Active",
  pushNotificationBody: "New ultra-speed WireGuard nodes established in Amsterdam and Singapore. Connect now!"
};

// Push alerts stack
let PENDING_PUSH_ALERTS: { id: string; title: string; body: string; timestamp: string }[] = [];

// REST API Traffic Logs
let TRAFFIC_LOGS: any[] = [];

function appendLog(method: string, url: string, status: number, latency: number, payload?: any, response?: any) {
  const timestamp = new Date().toLocaleTimeString();
  const id = "log_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  TRAFFIC_LOGS.unshift({
    id,
    timestamp,
    method,
    url,
    status,
    latency,
    payload: payload ? JSON.stringify(payload, null, 2) : undefined,
    response: response ? JSON.stringify(response, null, 2) : undefined
  });
  if (TRAFFIC_LOGS.length > 50) TRAFFIC_LOGS.pop();
}

// REST Middleware Logger
app.use((req, res, next) => {
  if (req.url.startsWith("/api/")) {
    const start = Date.now();
    res.on("finish", () => {
      const delay = Date.now() - start;
      appendLog(req.method, req.url, res.statusCode, delay, req.body, res.locals.body);
    });
  }
  next();
});

// ──────────────────────────────────────────
// REXLINK.IR AUTHENTICATION & SUBSCRIPTION APIs
// ──────────────────────────────────────────
const REXLINK_USERS: any[] = [
  {
    id: "rex_09143827266",
    username: "awat_pro",
    phone: "09143827266",
    email: "Info.Awat@gmail.com",
    planName: "حساب VIP نامحدود ۶۰ گیگابایت (rexlink.ir)",
    totalTrafficGb: 60,
    usedTrafficMb: 450,
    expireDate: "1405/08/30 - 2026/11/20",
    daysRemaining: 45,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09143827266",
    token: "rex_jwt_09143827266",
    isLoggedIn: true,
    serverAccessTier: "VIP"
  },
  {
    id: "rex_09121234567",
    username: "rex_vip_tehran",
    phone: "09121234567",
    email: "vip@rexlink.ir",
    planName: "اشتراک نامحدود ۱۰۰ گیگابایت (rexlink.ir)",
    totalTrafficGb: 100,
    usedTrafficMb: 1250,
    expireDate: "1405/11/15 - 2027/02/04",
    daysRemaining: 120,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09121234567",
    token: "rex_jwt_09121234567",
    isLoggedIn: true,
    serverAccessTier: "VIP"
  }
];

app.post("/api/rexlink/register", (req, res) => {
  const { username, phone, email, password, referralCode, plan } = req.body;
  const cleanPhone = phone ? phone.trim() : "09" + Math.floor(100000000 + Math.random() * 900000000);
  const cleanUser = username ? username.trim() : `Rex_${cleanPhone.slice(-4)}`;
  const uuid = Math.random().toString(36).substring(2, 12);

  const isVip = plan === "vip" || Boolean(referralCode);
  const totalGb = isVip ? 60 : 10;

  const newUser = {
    id: "rex_" + uuid,
    username: cleanUser,
    phone: cleanPhone,
    email: email ? email.trim() : `${cleanUser.toLowerCase()}@rexlink.ir`,
    planName: isVip ? "اشتراک VIP هدیه ۶۰ گیگابایت (rexlink.ir)" : "اشتراک رایگان آزمایشی ۱۰ گیگابایت",
    totalTrafficGb: totalGb,
    usedTrafficMb: 0,
    expireDate: "1405/09/15 - 2026/12/05",
    daysRemaining: 60,
    subscriptionUrl: `https://rexlink.ir/sub/${uuid}`,
    token: `rex_jwt_${uuid}`,
    isLoggedIn: true,
    serverAccessTier: isVip ? "VIP" : "PRO",
    createdAt: new Date().toISOString()
  };

  REXLINK_USERS.push(newUser);
  ACTIVE_SESSION = newUser;

  res.status(201).json({
    success: true,
    message: "حساب کاربری در سامانه rexlink.ir با موفقیت ثبت شد و هدیه فعال گردید.",
    user: newUser
  });
});

app.post("/api/rexlink/login", (req, res) => {
  const { identifier, password } = req.body;
  const cleanId = (identifier || "").trim();

  // Find user by phone, username or email
  let user = REXLINK_USERS.find(
    u => u.phone === cleanId || u.username.toLowerCase() === cleanId.toLowerCase() || u.email.toLowerCase() === cleanId.toLowerCase()
  );

  // If not found in memory, create a dynamic profile based on identifier
  if (!user && cleanId) {
    const isVip = cleanId.includes("0914") || cleanId.toLowerCase().includes("vip");
    const uuid = Math.random().toString(36).substring(2, 10);
    user = {
      id: "rex_" + uuid,
      username: cleanId.startsWith("09") ? `User_${cleanId.slice(-4)}` : cleanId,
      phone: cleanId.startsWith("09") ? cleanId : "09143827266",
      email: cleanId.includes("@") ? cleanId : `${cleanId.replace(/[^a-zA-Z0-9]/g, "")}@rexlink.ir`,
      planName: isVip ? "پلن VIP نامحدود ۶۰ گیگابایت (rexlink.ir)" : "پلن استاندارد ۳۰ روزه",
      totalTrafficGb: isVip ? 60 : 30,
      usedTrafficMb: 450,
      expireDate: "1405/08/30 - 2026/11/20",
      daysRemaining: 45,
      subscriptionUrl: `https://rexlink.ir/sub/${uuid}`,
      token: `rex_jwt_${uuid}`,
      isLoggedIn: true,
      serverAccessTier: isVip ? "VIP" : "PRO"
    };
    REXLINK_USERS.push(user);
  }

  if (!user) {
    res.status(400).json({ success: false, message: "اطلاعات ورود نامعتبر است." });
    return;
  }

  ACTIVE_SESSION = user;
  res.status(200).json({
    success: true,
    message: "ورود موفقیت‌آمیز بود.",
    user
  });
});

app.post("/api/rexlink/import-sub", (req, res) => {
  const { subUrl } = req.body;
  if (!subUrl) {
    res.status(400).json({ success: false, message: "لینک سابسکرایب ارائه نشده است." });
    return;
  }

  const token = subUrl.replace("https://rexlink.ir/sub/", "").trim();
  const imported = {
    id: "rex_sub_" + Math.random().toString(36).substring(2, 9),
    username: `RexSub_${token.substring(0, 5)}`,
    phone: "09143827266",
    email: `sub_${token.substring(0, 5)}@rexlink.ir`,
    planName: "اشتراک فعال متصل به لینک هوشمند (rexlink.ir)",
    totalTrafficGb: 80,
    usedTrafficMb: 120,
    expireDate: "1405/10/01 - 2026/12/20",
    daysRemaining: 90,
    subscriptionUrl: subUrl.startsWith("http") ? subUrl : `https://rexlink.ir/sub/${subUrl}`,
    token: token || "token_auto",
    isLoggedIn: true,
    serverAccessTier: "VIP"
  };

  ACTIVE_SESSION = imported;
  res.status(200).json({
    success: true,
    message: "لینک سابسکرایب با موفقیت تایید شد.",
    user: imported
  });
});

// ──────────────────────────────────────────
// AUTHENTICATION APIs
// ──────────────────────────────────────────
app.post("/api/register", (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) {
    const response = { error: "Email and password are standard requirements." };
    res.status(400).json(response);
    return;
  }
  const existing = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    const response = { error: "User already exists. Try logging in securely." };
    res.status(400).json(response);
    return;
  }

  const newUser = {
    email,
    name: name || "Verified User",
    authorized: true,
    jwtToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." + Math.random().toString(36).substring(7),
    subscriptionStatus: "Free Tier",
    expirationDate: "N/A"
  };
  USERS.push(newUser);
  ACTIVE_SESSION = newUser;

  res.status(201).json(newUser);
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = USERS.find(u => u.email.toLowerCase() === email?.toLowerCase());
  if (!user) {
    res.status(401).json({ error: "Invalid account credentials." });
    return;
  }
  ACTIVE_SESSION = user;
  res.status(200).json(user);
});

app.post("/api/logout", (req, res) => {
  ACTIVE_SESSION = null;
  res.status(200).json({ status: "Session destroyed. Android app local cache cleared." });
});

// ──────────────────────────────────────────
// USER APIs
// ──────────────────────────────────────────
app.get("/api/profile", (req, res) => {
  if (ADMIN_SYSTEM_CONFIG.maintenanceMode) {
    res.status(503).json({ error: "Service under maintenance", maintenance: true });
    return;
  }
  if (!ACTIVE_SESSION) {
    res.status(401).json({ error: "Unauthorized access. No JWT header token." });
    return;
  }
  res.status(200).json(ACTIVE_SESSION);
});

app.get("/api/subscriptions", (req, res) => {
  if (!ACTIVE_SESSION) {
    res.status(401).json({ error: "Token expired or missing." });
    return;
  }
  res.status(200).json({
    status: ACTIVE_SESSION.subscriptionStatus,
    expiresAt: ACTIVE_SESSION.expirationDate,
    plans: SUBSCRIPTION_PLANS
  });
});

// ──────────────────────────────────────────
// VPN CONFIGS & TUNNEL SELECTION APIs
// ──────────────────────────────────────────
app.get("/api/servers", (req, res) => {
  res.status(200).json(SERVERS);
});

app.get("/api/configs", (req, res) => {
  // Returns highly secure base64-config definitions for selected protocols
  const configs = SERVERS.map(s => ({
    id: "cfg_" + s.id,
    name: `${s.name} Config Block`,
    type: s.type,
    rawConfig: s.type === "WireGuard" 
      ? `[Interface]\nPrivateKey = wKG7vDIn+s...\nAddress = 10.0.0.1/24\nDNS = 1.1.1.1\n\n[Peer]\nPublicKey = ${s.protocolDetail.split("publicKey: ")[1]?.split(",")[0] || "peerSecretPublicKey="}\nEndpoint = ${s.host}:${s.port}\nAllowedIPs = 0.0.0.0/0`
      : s.type === "VMess"
      ? `{"v": "2", "ps": "${s.name}", "add": "${s.host}", "port": "${s.port}", "id": "8532c58a-6b83-4903-b0ee-e27efadfb2bb", "aid": "0", "net": "ws", "type": "none", "host": "", "path": "/graphql", "tls": "tls"}`
      : `trojan://${s.protocolDetail.split("password: ")[1]?.split(",")[0] || "secret"}@${s.host}:${s.port}?sni=${s.host}#${s.name}`
  }));
  res.status(200).json(configs);
});

app.post("/api/connect", (req, res) => {
  const { serverId } = req.body;
  const server = SERVERS.find(s => s.id === serverId);
  if (!server) {
    res.status(404).json({ error: "VPN node parameters not located." });
    return;
  }
  res.status(200).json({ status: "VPN tunnel initiated", server, secureToken: "sec_" + Math.random().toString(36).substring(7) });
});

app.post("/api/disconnect", (req, res) => {
  res.status(200).json({ status: "Virtual tunnel terminated. System DNS restored to factory settings." });
});

// ──────────────────────────────────────────
// STORE & BILLING APIs
// ──────────────────────────────────────────
app.get("/api/plans", (req, res) => {
  res.status(200).json(SUBSCRIPTION_PLANS);
});

app.post("/api/order", (req, res) => {
  const { planId, couponCode } = req.body;
  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
  if (!plan) {
    res.status(404).json({ error: "Subscription structural plan not found." });
    return;
  }

  let finalAmount = plan.price;
  let summary = `Activation for ${plan.name}`;
  if (couponCode && couponCode.toUpperCase() === "SAVE50") {
    finalAmount *= 0.5;
    summary += " (SAVINGS coupon code SAVE50 (50%) applied successfully)";
  }

  const orderId = "order_" + Math.random().toString(36).substring(7).toUpperCase();
  res.status(201).json({
    orderId,
    planName: plan.name,
    originalPrice: plan.price,
    finalAmount: Number(finalAmount.toFixed(2)),
    status: "Pending Payment",
    message: summary
  });
});

app.post("/api/payment", (req, res) => {
  const { orderId, cardNumber, expDate, amount, planName } = req.body;
  if (!orderId || !amount) {
    res.status(400).json({ error: "Order validation variables required." });
    return;
  }

  // Update ACTIVE_SESSION status to VIP Premium
  if (ACTIVE_SESSION) {
    ACTIVE_SESSION.subscriptionStatus = "VIP Premium";
    const date = new Date();
    date.setMonth(date.getMonth() + 12);
    ACTIVE_SESSION.expirationDate = date.toISOString().split("T")[0];
  }

  const invoiceNumber = "INV-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 8999 + 1000);
  const newInvoice = {
    id: "inv_" + Date.now(),
    planName: planName || "VIP Shield Subscription",
    amount: Number(amount),
    purchaseDate: new Date().toISOString().split("T")[0],
    expirationDate: ACTIVE_SESSION?.expirationDate || "2027-06-03",
    paymentMethod: cardNumber ? `Credit Card ending: ${cardNumber.slice(-4)}` : "Google Play Wallet Integration",
    status: "Completed" as const,
    invoiceNumber
  };

  INVOICES.unshift(newInvoice);
  res.status(200).json({
    status: "Payment Processed",
    message: "Android local purchase cache updated. Room database transaction committed.",
    invoice: newInvoice
  });
});

app.get("/api/orders", (req, res) => {
  res.status(200).json(INVOICES);
});

// ──────────────────────────────────────────
// LARAVEL ADMIN PANEL BACKEND STATE & CRUD APIs
// ──────────────────────────────────────────
let ADMIN_SERVER_NODES: any[] = [
  {
    id: "node_de_01",
    name: "Frankfurt Core Node-01",
    country: "آلمان",
    countryCode: "DE",
    flag: "🇩🇪",
    ipAddress: "194.135.24.110",
    domain: "fra-ovpn.rexlink.ir",
    status: "ONLINE",
    cpuUsage: 32,
    ramUsage: 48,
    bandwidthUsageGb: 1240,
    bandwidthTotalGb: 10000,
    activeConnections: 342,
    openvpn: {
      enabled: true,
      udpPort: 1194,
      tcpPort: 443,
      cipher: "AES-256-GCM",
      auth: "SHA256"
    },
    cisco: {
      enabled: true,
      port: 443,
      dtlsEnabled: true,
      certName: "rexlink-root-2026.crt"
    },
    v2ray: {
      enabled: true,
      vlessPort: 443,
      vmessPort: 8443,
      trojanPort: 2083,
      realityEnabled: true,
      sni: "yahoo.com"
    },
    wireguard: {
      enabled: true,
      port: 51820,
      publicKey: "mQ7vDIn+s8WNy8AUnM99An4YUX9YV="
    },
    shadowsocks: {
      enabled: true,
      port: 8388,
      method: "2022-blake3-aes-128-gcm"
    }
  },
  {
    id: "node_jp_01",
    name: "Tokyo Ultra AnyConnect Node-02",
    country: "ژاپن",
    countryCode: "JP",
    flag: "🇯🇵",
    ipAddress: "103.20.14.88",
    domain: "hnd-cisco.rexlink.ir",
    status: "ONLINE",
    cpuUsage: 45,
    ramUsage: 62,
    bandwidthUsageGb: 2480,
    bandwidthTotalGb: 10000,
    activeConnections: 512,
    openvpn: {
      enabled: true,
      udpPort: 1194,
      tcpPort: 993,
      cipher: "AES-256-GCM",
      auth: "SHA512"
    },
    cisco: {
      enabled: true,
      port: 443,
      dtlsEnabled: true,
      certName: "tokyo-cisco-ocserv.crt"
    },
    v2ray: {
      enabled: true,
      vlessPort: 443,
      vmessPort: 2053,
      trojanPort: 443,
      realityEnabled: true,
      sni: "apple.com"
    },
    wireguard: {
      enabled: false,
      port: 51820,
      publicKey: "tokyoWgPubSecret123="
    },
    shadowsocks: {
      enabled: true,
      port: 8388,
      method: "aes-256-gcm"
    }
  },
  {
    id: "node_nl_01",
    name: "Amsterdam V2Ray Reality Cluster",
    country: "هلند",
    countryCode: "NL",
    flag: "🇳🇱",
    ipAddress: "185.220.101.44",
    domain: "ams-v2.rexlink.ir",
    status: "ONLINE",
    cpuUsage: 18,
    ramUsage: 35,
    bandwidthUsageGb: 3890,
    bandwidthTotalGb: 20000,
    activeConnections: 680,
    openvpn: {
      enabled: false,
      udpPort: 1194,
      tcpPort: 443,
      cipher: "AES-256-GCM",
      auth: "SHA256"
    },
    cisco: {
      enabled: false,
      port: 443,
      dtlsEnabled: false,
      certName: "ams-cert.crt"
    },
    v2ray: {
      enabled: true,
      vlessPort: 443,
      vmessPort: 8080,
      trojanPort: 443,
      realityEnabled: true,
      sni: "microsoft.com"
    },
    wireguard: {
      enabled: true,
      port: 51820,
      publicKey: "amsWgPublicKeyXYZ=="
    },
    shadowsocks: {
      enabled: true,
      port: 8388,
      method: "2022-blake3-aes-128-gcm"
    }
  },
  {
    id: "node_fi_01",
    name: "Helsinki ocserv Cisco High-Security",
    country: "فنلاند",
    countryCode: "FI",
    flag: "🇫🇮",
    ipAddress: "95.216.14.202",
    domain: "hel-cisco.rexlink.ir",
    status: "ONLINE",
    cpuUsage: 25,
    ramUsage: 40,
    bandwidthUsageGb: 890,
    bandwidthTotalGb: 10000,
    activeConnections: 210,
    openvpn: {
      enabled: true,
      udpPort: 1194,
      tcpPort: 8443,
      cipher: "CHACHA20-POLY1305",
      auth: "SHA512"
    },
    cisco: {
      enabled: true,
      port: 8443,
      dtlsEnabled: true,
      certName: "finland-ocserv-ca.crt"
    },
    v2ray: {
      enabled: true,
      vlessPort: 443,
      vmessPort: 443,
      trojanPort: 443,
      realityEnabled: true,
      sni: "cloudflare.com"
    },
    wireguard: {
      enabled: true,
      port: 51820,
      publicKey: "helsinkiWgKeyPub="
    },
    shadowsocks: {
      enabled: false,
      port: 8388,
      method: "aes-256-gcm"
    }
  }
];

let ADMIN_USER_ACCOUNTS: any[] = [
  {
    id: "user_001",
    username: "awat_pro",
    phone: "09143827266",
    email: "Info.Awat@gmail.com",
    planName: "حساب VIP نامحدود ۶۰ گیگابایت (rexlink.ir)",
    totalTrafficGb: 60,
    usedTrafficMb: 450,
    expireDate: "1405/08/30 - 2026/11/20",
    daysRemaining: 45,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09143827266",
    token: "rex_jwt_09143827266",
    status: "ACTIVE",
    serverAccessTier: "VIP",
    allowedProtocols: ["OpenVPN", "CiscoAnyConnect", "VLESS", "VMess", "Trojan", "WireGuard", "Shadowsocks"],
    multiUserLimit: 5,
    createdAt: "2026-05-10"
  },
  {
    id: "user_002",
    username: "tehran_vip_99",
    phone: "09121234567",
    email: "vip@rexlink.ir",
    planName: "اشتراک نامحدود ۱۰۰ گیگابایت (rexlink.ir)",
    totalTrafficGb: 100,
    usedTrafficMb: 1250,
    expireDate: "1405/11/15 - 2027/02/04",
    daysRemaining: 120,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09121234567",
    token: "rex_jwt_09121234567",
    status: "ACTIVE",
    serverAccessTier: "VIP",
    allowedProtocols: ["OpenVPN", "CiscoAnyConnect", "VLESS", "WireGuard"],
    multiUserLimit: 3,
    createdAt: "2026-06-01"
  },
  {
    id: "user_003",
    username: "karaj_gamer",
    phone: "09355554321",
    email: "gamer@rexlink.ir",
    planName: "پلن گیمینگ با پینگ پایین (۳۰ روز)",
    totalTrafficGb: 40,
    usedTrafficMb: 18200,
    expireDate: "1405/07/20 - 2026/10/11",
    daysRemaining: 18,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09355554321",
    token: "rex_jwt_09355554321",
    status: "ACTIVE",
    serverAccessTier: "PRO",
    allowedProtocols: ["WireGuard", "OpenVPN", "VLESS"],
    multiUserLimit: 2,
    createdAt: "2026-07-15"
  },
  {
    id: "user_004",
    username: "guest_trial_01",
    phone: "09012345678",
    email: "trial@rexlink.ir",
    planName: "پلن رایگان آزمایشی ۱۰ گیگابایت",
    totalTrafficGb: 10,
    usedTrafficMb: 9800,
    expireDate: "1405/06/05 - 2026/08/26",
    daysRemaining: 3,
    subscriptionUrl: "https://rexlink.ir/sub/rex_09012345678",
    token: "rex_jwt_09012345678",
    status: "ACTIVE",
    serverAccessTier: "FREE",
    allowedProtocols: ["VMess", "VLESS"],
    multiUserLimit: 1,
    createdAt: "2026-08-01"
  }
];

let ADMIN_PROTOCOLS_CONFIG = {
  openvpn: {
    defaultUdpPort: 1194,
    defaultTcpPort: 443,
    cipher: "AES-256-GCM",
    dnsServers: ["1.1.1.1", "8.8.8.8"],
    mtu: 1500,
    sampleOvpnConfig: `client
dev tun
proto udp
remote fra-ovpn.rexlink.ir 1194
resolv-retry infinite
nobind
persist-key
persist-tun
remote-cert-tls server
cipher AES-256-GCM
auth SHA256
key-direction 1
compress lz4
verb 3
<ca>
-----BEGIN CERTIFICATE-----
MIIDRjCCAi6gAwIBAgIUQZ5+6vBv2w9k0Y8V9y...[REXLINK ROOT CA 2026]...
-----END CERTIFICATE-----
</ca>`
  },
  cisco: {
    defaultPort: 443,
    dtlsPort: 443,
    serverCert: "rexlink-root-2026.crt",
    authMethod: "plain[passwd=/etc/ocserv/ocpasswd],radius[config=/etc/radcli/radiusclient.conf]",
    sampleOcservConfig: `auth = "plain[passwd=/etc/ocserv/ocpasswd]"
tcp-port = 443
udp-port = 443
run-as-user = ocserv
run-as-group = ocserv
socket-file = /var/run/ocserv-socket
server-cert = /etc/ssl/certs/rexlink.crt
server-key = /etc/ssl/private/rexlink.key
max-clients = 1024
max-same-clients = 5
dpd = 90
mobile-dpd = 1800
try-mtu-discovery = true
tunnel-all-dns = true
dns = 1.1.1.1
dns = 8.8.8.8
default-domain = rexlink.ir
ipv4-network = 192.168.100.0/24`
  },
  v2ray: {
    coreVersion: "Xray-core v1.8.24 (64-bit)",
    realitySni: "yahoo.com, apple.com, microsoft.com, cloudflare.com",
    realityPublicKey: "mQ7vDIn+s8WNy8AUnM99An4YUX9YV=",
    trojanSecret: "passwordIstanbul99",
    wsPath: "/graphql",
    sampleXrayConfig: `{
  "log": { "loglevel": "warning" },
  "inbounds": [
    {
      "port": 443,
      "protocol": "vless",
      "settings": {
        "clients": [{ "id": "8532c58a-6b83-4903-b0ee-e27efadfb2bb", "flow": "xtls-rprx-vision" }],
        "decryption": "none"
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "show": false,
          "dest": "yahoo.com:443",
          "serverNames": ["yahoo.com", "www.yahoo.com"],
          "privateKey": "aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890=",
          "shortIds": ["", "0123456789abcdef"]
        }
      }
    }
  ]
}`
  }
};

// ──────────────────────────────────────────
// LARAVEL ADMIN REST ENDPOINTS
// ──────────────────────────────────────────
app.get("/api/admin/overview", (req, res) => {
  const totalNodes = ADMIN_SERVER_NODES.length;
  const onlineNodes = ADMIN_SERVER_NODES.filter(n => n.status === "ONLINE").length;
  const totalUsers = ADMIN_USER_ACCOUNTS.length;
  const activeUsers = ADMIN_USER_ACCOUNTS.filter(u => u.status === "ACTIVE").length;
  
  const totalBandwidthUsedGb = ADMIN_SERVER_NODES.reduce((acc, n) => acc + (n.bandwidthUsageGb || 0), 0);
  const totalActiveConnections = ADMIN_SERVER_NODES.reduce((acc, n) => acc + (n.activeConnections || 0), 0);

  const protocolDistribution = {
    openvpn: ADMIN_SERVER_NODES.filter(n => n.openvpn.enabled).length,
    cisco: ADMIN_SERVER_NODES.filter(n => n.cisco.enabled).length,
    v2ray: ADMIN_SERVER_NODES.filter(n => n.v2ray.enabled).length,
    wireguard: ADMIN_SERVER_NODES.filter(n => n.wireguard.enabled).length,
    shadowsocks: ADMIN_SERVER_NODES.filter(n => n.shadowsocks.enabled).length
  };

  res.status(200).json({
    success: true,
    totalNodes,
    onlineNodes,
    totalUsers,
    activeUsers,
    totalBandwidthUsedGb,
    totalActiveConnections,
    protocolDistribution,
    laravelVersion: "Laravel 11.24.0 (PHP 8.3.10 - FPM)",
    filamentVersion: "Filament v3.2.115",
    serverLoadAvg: "0.42, 0.38, 0.31",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/admin/nodes", (req, res) => {
  res.status(200).json({ success: true, nodes: ADMIN_SERVER_NODES });
});

app.post("/api/admin/nodes", (req, res) => {
  const nodeData = req.body;
  const id = "node_" + Math.random().toString(36).substring(2, 8);
  const newNode = {
    id,
    name: nodeData.name || "New VPN Node",
    country: nodeData.country || "آلمان",
    countryCode: nodeData.countryCode || "DE",
    flag: nodeData.flag || "🇩🇪",
    ipAddress: nodeData.ipAddress || "185.220.101." + Math.floor(Math.random() * 200 + 10),
    domain: nodeData.domain || `${id}.rexlink.ir`,
    status: "ONLINE",
    cpuUsage: Math.floor(Math.random() * 30 + 10),
    ramUsage: Math.floor(Math.random() * 40 + 20),
    bandwidthUsageGb: 0,
    bandwidthTotalGb: nodeData.bandwidthTotalGb || 10000,
    activeConnections: 0,
    openvpn: nodeData.openvpn || { enabled: true, udpPort: 1194, tcpPort: 443, cipher: "AES-256-GCM", auth: "SHA256" },
    cisco: nodeData.cisco || { enabled: true, port: 443, dtlsEnabled: true, certName: "rexlink-root.crt" },
    v2ray: nodeData.v2ray || { enabled: true, vlessPort: 443, vmessPort: 8080, trojanPort: 443, realityEnabled: true, sni: "yahoo.com" },
    wireguard: nodeData.wireguard || { enabled: true, port: 51820, publicKey: "newWgKey=" },
    shadowsocks: nodeData.shadowsocks || { enabled: true, port: 8388, method: "2022-blake3-aes-128-gcm" }
  };

  ADMIN_SERVER_NODES.push(newNode);

  // Sync with client SERVERS list
  SERVERS.push({
    id: newNode.id,
    name: newNode.name,
    country: newNode.country,
    countryCode: newNode.countryCode,
    flag: newNode.flag,
    host: newNode.domain,
    port: newNode.openvpn.enabled ? newNode.openvpn.udpPort : 443,
    type: newNode.openvpn.enabled ? "OpenVPN" : newNode.cisco.enabled ? "CiscoAnyConnect" : "VLESS",
    ping: Math.floor(Math.random() * 60 + 50),
    load: newNode.cpuUsage,
    isPremium: true,
    isEnabled: true,
    protocolDetail: `domain: ${newNode.domain}`
  });

  res.status(201).json({ success: true, message: "نود سرور جدید در پنل لاراول ثبت و فعال گردید.", node: newNode });
});

app.put("/api/admin/nodes/:id", (req, res) => {
  const { id } = req.params;
  const node = ADMIN_SERVER_NODES.find(n => n.id === id);
  if (!node) {
    res.status(404).json({ success: false, message: "نود مورد نظر یافت نشد." });
    return;
  }
  Object.assign(node, req.body);
  res.status(200).json({ success: true, message: "تنظیمات نود با موفقیت در لاراول بروز شد.", node });
});

app.delete("/api/admin/nodes/:id", (req, res) => {
  const { id } = req.params;
  ADMIN_SERVER_NODES = ADMIN_SERVER_NODES.filter(n => n.id !== id);
  SERVERS = SERVERS.filter(s => s.id !== id);
  res.status(200).json({ success: true, message: "نود سرور با موفقیت حذف گردید." });
});

app.get("/api/admin/users", (req, res) => {
  res.status(200).json({ success: true, users: ADMIN_USER_ACCOUNTS });
});

app.post("/api/admin/users", (req, res) => {
  const userData = req.body;
  const uid = "user_" + Math.random().toString(36).substring(2, 7);
  const token = "rex_jwt_" + (userData.phone || uid);
  const newUser = {
    id: uid,
    username: userData.username || `User_${uid.slice(-4)}`,
    phone: userData.phone || "0912" + Math.floor(1000000 + Math.random() * 9000000),
    email: userData.email || `${userData.username || uid}@rexlink.ir`,
    planName: userData.planName || "حساب VIP نامحدود ۶۰ گیگابایت (rexlink.ir)",
    totalTrafficGb: Number(userData.totalTrafficGb) || 60,
    usedTrafficMb: 0,
    expireDate: "1405/10/01 - 2026/12/20",
    daysRemaining: Number(userData.daysRemaining) || 60,
    subscriptionUrl: `https://rexlink.ir/sub/${uid}`,
    token,
    status: "ACTIVE",
    serverAccessTier: userData.serverAccessTier || "VIP",
    allowedProtocols: userData.allowedProtocols || ["OpenVPN", "CiscoAnyConnect", "VLESS", "VMess", "Trojan", "WireGuard", "Shadowsocks"],
    multiUserLimit: Number(userData.multiUserLimit) || 3,
    createdAt: new Date().toISOString().split("T")[0]
  };

  ADMIN_USER_ACCOUNTS.unshift(newUser);
  res.status(201).json({ success: true, message: "کاربر با موفقیت در دیتابیس لاراول ثبت شد.", user: newUser });
});

app.put("/api/admin/users/:id/action", (req, res) => {
  const { id } = req.params;
  const { action, value } = req.body;
  const user = ADMIN_USER_ACCOUNTS.find(u => u.id === id);
  if (!user) {
    res.status(404).json({ success: false, message: "کاربر یافت نشد." });
    return;
  }

  if (action === "reset_usage") {
    user.usedTrafficMb = 0;
  } else if (action === "extend_30_days") {
    user.daysRemaining += 30;
  } else if (action === "toggle_status") {
    user.status = user.status === "ACTIVE" ? "BANNED" : "ACTIVE";
  } else if (action === "update_quota") {
    user.totalTrafficGb = Number(value) || user.totalTrafficGb;
  }

  res.status(200).json({ success: true, message: `عملیات ${action} با موفقیت انجام گردید.`, user });
});

app.delete("/api/admin/users/:id", (req, res) => {
  const { id } = req.params;
  ADMIN_USER_ACCOUNTS = ADMIN_USER_ACCOUNTS.filter(u => u.id !== id);
  res.status(200).json({ success: true, message: "کاربر از دیتابیس لاراول حذف گردید." });
});

app.get("/api/admin/protocols", (req, res) => {
  res.status(200).json({ success: true, protocols: ADMIN_PROTOCOLS_CONFIG });
});

app.put("/api/admin/protocols", (req, res) => {
  ADMIN_PROTOCOLS_CONFIG = { ...ADMIN_PROTOCOLS_CONFIG, ...req.body };
  res.status(200).json({ success: true, message: "تنظیمات هسته پروتکل‌ها ذخیره شد.", protocols: ADMIN_PROTOCOLS_CONFIG });
});

// ──────────────────────────────────────────
// ENTERPRISE PLANS & TARIFFS CRUD
// ──────────────────────────────────────────
let ADMIN_PLANS = [...SUBSCRIPTION_PLANS];

app.get("/api/admin/plans", (req, res) => {
  res.status(200).json({ success: true, plans: ADMIN_PLANS });
});

app.post("/api/admin/plans", (req, res) => {
  const planData = req.body;
  const id = "plan_" + Math.random().toString(36).substring(2, 8);
  const newPlan = {
    id,
    name: planData.name || "پلن اختصاصی جدید",
    price: Number(planData.price) || 99000,
    durationMonths: Number(planData.durationMonths) || 1,
    durationDays: Number(planData.durationDays) || 30,
    trafficGb: Number(planData.trafficGb) || 50,
    deviceLimit: Number(planData.deviceLimit) || 2,
    isPopular: Boolean(planData.isPopular),
    features: Array.isArray(planData.features) ? planData.features : [
      `ترافیک ${planData.trafficGb || 50} گیگابایت`,
      "پشتیبانی از پروتکل‌های Reality و WireGuard",
      `${planData.deviceLimit || 2} کاربر همزمان`
    ]
  };
  ADMIN_PLANS.push(newPlan);
  res.status(201).json({ success: true, message: "تعرفه جدید با موفقیت اضافه شد.", plan: newPlan });
});

app.put("/api/admin/plans/:id", (req, res) => {
  const { id } = req.params;
  const plan = ADMIN_PLANS.find(p => p.id === id);
  if (!plan) {
    res.status(404).json({ success: false, message: "پلن مورد نظر پیدا نشد." });
    return;
  }
  Object.assign(plan, req.body);
  res.status(200).json({ success: true, message: "پلن با موفقیت ویرایش گردید.", plan });
});

app.delete("/api/admin/plans/:id", (req, res) => {
  const { id } = req.params;
  ADMIN_PLANS = ADMIN_PLANS.filter(p => p.id !== id);
  res.status(200).json({ success: true, message: "پلن با موفقیت حذف گردید." });
});

// ──────────────────────────────────────────
// ORDERS & TRANSACTIONS MANAGEMENT
// ──────────────────────────────────────────
let ADMIN_ORDERS = [
  {
    id: "ord_1001",
    invoiceNumber: "INV-1405-1001",
    username: "awat_pro",
    phone: "09143827266",
    planName: "پلن ۳ ماهه ویژه VIP (پرفروش‌ترین)",
    amount: 129000,
    currency: "تومان",
    paymentMethod: "درگاه زرین‌پال شاپرک",
    status: "COMPLETED",
    trackingCode: "ZP-84910283",
    date: "1405/06/20 - 15:42"
  },
  {
    id: "ord_1002",
    invoiceNumber: "INV-1405-1002",
    username: "tehran_vip_99",
    phone: "09121234567",
    planName: "پلن ۱ ساله نامحدود طلایی",
    amount: 349000,
    currency: "تومان",
    paymentMethod: "کارت به کارت (تایید ادمین)",
    status: "COMPLETED",
    trackingCode: "CARD-91823",
    date: "1405/06/21 - 10:15"
  },
  {
    id: "ord_1003",
    invoiceNumber: "INV-1405-1003",
    username: "karaj_gamer",
    phone: "09355554321",
    planName: "پلن ۳۰ روزه استاندارد",
    amount: 49000,
    currency: "تومان",
    paymentMethod: "رمزارز USDT (TRC-20)",
    status: "COMPLETED",
    trackingCode: "TX-0x9a8f12c",
    date: "1405/06/22 - 19:30"
  },
  {
    id: "ord_1004",
    invoiceNumber: "INV-1405-1004",
    username: "guest_trial_01",
    phone: "09012345678",
    planName: "پلن ۳۰ روزه استاندارد",
    amount: 49000,
    currency: "تومان",
    paymentMethod: "درگاه نکست‌پی",
    status: "PENDING",
    trackingCode: "NP-002914",
    date: "1405/06/23 - 11:05"
  }
];

app.get("/api/admin/orders", (req, res) => {
  res.status(200).json({ success: true, orders: ADMIN_ORDERS });
});

app.put("/api/admin/orders/:id", (req, res) => {
  const { id } = req.params;
  const order = ADMIN_ORDERS.find(o => o.id === id);
  if (!order) {
    res.status(404).json({ success: false, message: "سفارش پیدا نشد." });
    return;
  }
  Object.assign(order, req.body);
  res.status(200).json({ success: true, message: "وضعیت سفارش تغییر یافت.", order });
});

// ──────────────────────────────────────────
// SMART ROUTING & FIREWALL RULES
// ──────────────────────────────────────────
let ADMIN_ROUTING_CONFIG = {
  bypassIranIps: true,
  bypassDomesticBanks: true,
  blockAdvertisements: true,
  blockMalware: true,
  blockTorrents: true,
  dnsServerPrimary: "1.1.1.1",
  dnsServerSecondary: "8.8.8.8",
  cleanBrowsing: true,
  customDirectDomains: [
    "shaparak.ir",
    "telewebion.com",
    "aparat.com",
    "divar.ir",
    "digikala.com",
    "bale.ai",
    "eitaa.com",
    "rubika.ir",
    "torob.com",
    "snapp.ir"
  ],
  customBlockedDomains: [
    "doubleclick.net",
    "googlesyndication.com",
    "adservice.google.com",
    "tracker.co",
    "popads.net"
  ],
  activeSnilist: [
    "speedtest.net",
    "zoom.us",
    "microsoft.com",
    "samsung.com",
    "cloudflare.com",
    "discord.gg",
    "apple.com"
  ]
};

app.get("/api/admin/routing", (req, res) => {
  res.status(200).json({ success: true, routing: ADMIN_ROUTING_CONFIG });
});

app.put("/api/admin/routing", (req, res) => {
  ADMIN_ROUTING_CONFIG = { ...ADMIN_ROUTING_CONFIG, ...req.body };
  res.status(200).json({ success: true, message: "تنظیمات روتینگ و فایروال با موفقیت ذخیره شد.", routing: ADMIN_ROUTING_CONFIG });
});

// ──────────────────────────────────────────
// BROADCAST MESSAGES & ANNOUNCEMENTS
// ──────────────────────────────────────────
let ADMIN_BROADCASTS = [
  {
    id: "bc_1",
    title: "سرورهای نسل جدید آلمان و فنلاند فعال شد",
    message: "کاربران گرامی، نودهای پرسرعت با پورت ۱۰ گیگابیت اختصاصی و پروتکل WireGuard در لوکیشن‌های فرانکفورت و هلسینکی اضافه شدند.",
    severity: "info",
    active: true,
    targetAudience: "ALL",
    createdAt: "1405/06/22 14:30"
  },
  {
    id: "bc_2",
    title: "به‌روزرسانی هسته ضد فیلتر Xray Reality",
    message: "پروتکل VLESS Reality با کلیدهای امنیتی جدید بهینه‌سازی شد. پینگ تایم تا ۳۵٪ کاهش یافت.",
    severity: "success",
    active: true,
    targetAudience: "VIP",
    createdAt: "1405/06/23 09:15"
  }
];

app.get("/api/admin/broadcasts", (req, res) => {
  res.status(200).json({ success: true, broadcasts: ADMIN_BROADCASTS });
});

app.post("/api/admin/broadcasts", (req, res) => {
  const { title, message, severity, targetAudience } = req.body;
  const newBc = {
    id: "bc_" + Date.now(),
    title: title || "اطلاعیه مهم مدیریت",
    message: message || "متن پیام",
    severity: severity || "info",
    active: true,
    targetAudience: targetAudience || "ALL",
    createdAt: new Date().toLocaleDateString("fa-IR") + " " + new Date().toLocaleTimeString("fa-IR")
  };
  ADMIN_BROADCASTS.unshift(newBc);
  res.status(201).json({ success: true, message: "اطلاعیه با موفقیت ارسال شد.", broadcast: newBc });
});

app.delete("/api/admin/broadcasts/:id", (req, res) => {
  const { id } = req.params;
  ADMIN_BROADCASTS = ADMIN_BROADCASTS.filter(b => b.id !== id);
  res.status(200).json({ success: true, message: "اطلاعیه حذف شد." });
});

// ──────────────────────────────────────────
// NODE DIAGNOSTICS & ACTIONS
// ──────────────────────────────────────────
app.post("/api/admin/nodes/:id/restart", (req, res) => {
  const { id } = req.params;
  const node = ADMIN_SERVER_NODES.find(n => n.id === id);
  if (!node) {
    res.status(404).json({ success: false, message: "نود پیدا نشد." });
    return;
  }
  // Simulate service restart
  node.cpuUsage = 12;
  node.ramUsage = 28;
  res.status(200).json({ success: true, message: `سرویس‌های نود ${node.name} (Xray, ocserv, WireGuard) با موفقیت ری‌استارت شدند.` });
});

app.post("/api/admin/nodes/:id/ping", (req, res) => {
  const { id } = req.params;
  const node = ADMIN_SERVER_NODES.find(n => n.id === id);
  if (!node) {
    res.status(404).json({ success: false, message: "نود پیدا نشد." });
    return;
  }
  const simulatedPing = Math.floor(Math.random() * 45 + 32);
  res.status(200).json({ success: true, ping: simulatedPing, packetLoss: 0, status: "EXCELLENT" });
});

// ──────────────────────────────────────────
// BATCH USER ACTIONS
// ──────────────────────────────────────────
app.post("/api/admin/users/batch", (req, res) => {
  const { action, userIds, extraDays, quotaGb } = req.body;
  if (!Array.isArray(userIds) || userIds.length === 0) {
    res.status(400).json({ success: false, message: "هیچ کاربری انتخاب نشده است." });
    return;
  }

  let modifiedCount = 0;
  ADMIN_USER_ACCOUNTS.forEach(u => {
    if (userIds.includes(u.id)) {
      modifiedCount++;
      if (action === "extend_days") {
        u.daysRemaining += Number(extraDays) || 30;
      } else if (action === "reset_usage") {
        u.usedTrafficMb = 0;
      } else if (action === "set_quota") {
        u.totalTrafficGb = Number(quotaGb) || u.totalTrafficGb;
      } else if (action === "suspend") {
        u.status = "BANNED";
      } else if (action === "activate") {
        u.status = "ACTIVE";
      }
    }
  });

  res.status(200).json({
    success: true,
    message: `عملیات روی ${modifiedCount} کاربر با موفقیت اعمال گردید.`,
    modifiedCount
  });
});

// ──────────────────────────────────────────
// FULL DATABASE BACKUP & RESTORE
// ──────────────────────────────────────────
app.get("/api/admin/backup/export", (req, res) => {
  const dump = {
    exportedAt: new Date().toISOString(),
    system: "REX VPN Enterprise Controller v2.6",
    nodes: ADMIN_SERVER_NODES,
    users: ADMIN_USER_ACCOUNTS,
    plans: ADMIN_PLANS,
    orders: ADMIN_ORDERS,
    routing: ADMIN_ROUTING_CONFIG,
    protocols: ADMIN_PROTOCOLS_CONFIG,
    broadcasts: ADMIN_BROADCASTS
  };

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Content-Disposition", `attachment; filename="rexvpn-backup-${Date.now()}.json"`);
  res.send(JSON.stringify(dump, null, 2));
});

app.post("/api/admin/backup/import", (req, res) => {
  try {
    const data = req.body;
    if (data.nodes && Array.isArray(data.nodes)) ADMIN_SERVER_NODES = data.nodes;
    if (data.users && Array.isArray(data.users)) ADMIN_USER_ACCOUNTS = data.users;
    if (data.plans && Array.isArray(data.plans)) ADMIN_PLANS = data.plans;
    if (data.orders && Array.isArray(data.orders)) ADMIN_ORDERS = data.orders;
    if (data.routing) ADMIN_ROUTING_CONFIG = data.routing;
    if (data.protocols) ADMIN_PROTOCOLS_CONFIG = data.protocols;
    if (data.broadcasts && Array.isArray(data.broadcasts)) ADMIN_BROADCASTS = data.broadcasts;

    res.status(200).json({ success: true, message: "پشتیبان با موفقیت بازگردانی شد و تمام سرویس‌ها بروز شدند." });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "خطا در پردازش فایل بک‌آپ: " + err.message });
  }
});

app.get("/api/admin/laravel-architecture", (req, res) => {
  res.status(200).json({
    success: true,
    framework: "Laravel 11.x + Filament Admin Panel",
    phpVersion: "PHP 8.3",
    database: "PostgreSQL / MySQL with Redis Caching",
    services: [
      { name: "OpenVpnRadiusService", description: "Radius/PAM authentication daemon, dynamic client cert issuance" },
      { name: "CiscoOcservManager", description: "ocserv control daemon, DTLS 1.2 routing, IP pool allocator" },
      { name: "V2RayXrayManager", description: "Reality/XTLS Vision SNI rotater, VMess/VLESS UUID subscriber bridge" },
      { name: "WireGuardKeyManager", description: "Interface tunnel generator, Curve25519 keypair automation" },
      { name: "RexlinkSubscriptionGateway", description: "Sub-link dispatcher, JWT encoder, traffic limiter middleware" }
    ]
  });
});

// ──────────────────────────────────────────
// ADMIN CONTROL PANEL APIs
// ──────────────────────────────────────────
app.get("/api/admin/system-config", (req, res) => {
  res.status(200).json({
    ...ADMIN_SYSTEM_CONFIG,
    activeAlerts: PENDING_PUSH_ALERTS
  });
});

app.post("/api/admin/update-system", (req, res) => {
  const { maintenanceMode, forceUpdateVersion, currentAppVersion } = req.body;
  if (maintenanceMode !== undefined) ADMIN_SYSTEM_CONFIG.maintenanceMode = maintenanceMode;
  if (forceUpdateVersion !== undefined) ADMIN_SYSTEM_CONFIG.forceUpdateVersion = forceUpdateVersion;
  if (currentAppVersion !== undefined) ADMIN_SYSTEM_CONFIG.currentAppVersion = currentAppVersion;
  
  res.status(200).json({ status: "System Configuration hot-updated successfully.", config: ADMIN_SYSTEM_CONFIG });
});

app.post("/api/admin/toggle-server", (req, res) => {
  const { serverId, isEnabled } = req.body;
  const server = SERVERS.find(s => s.id === serverId);
  if (!server) {
    res.status(404).json({ error: "Server node parameter not found." });
    return;
  }
  server.isEnabled = isEnabled;
  res.status(200).json({ status: `Server node ${server.name} toggled successfully.`, server });
});

app.post("/api/admin/push-notification", (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    res.status(400).json({ error: "Log requires standard title and body variables." });
    return;
  }
  const item = {
    id: "alert_" + Date.now(),
    title,
    body,
    timestamp: new Date().toLocaleTimeString()
  };
  PENDING_PUSH_ALERTS.unshift(item);
  if (PENDING_PUSH_ALERTS.length > 5) PENDING_PUSH_ALERTS.pop();
  res.status(200).json({ status: "Push alert dispatched over background services.", activeAlert: item });
});

app.get("/api/admin/logs", (req, res) => {
  res.status(200).json({ logs: TRAFFIC_LOGS });
});

app.get("/api/logs", (req, res) => {
  res.status(200).json({ logs: TRAFFIC_LOGS });
});

app.post("/api/logs/clear", (req, res) => {
  TRAFFIC_LOGS.length = 0;
  res.status(200).json({ status: "Logs cleared successfully", logs: [] });
});

// ──────────────────────────────────────────
// GEMINI SYSTEM ARCHITECT API
// ──────────────────────────────────────────
app.post("/api/architect/ask", async (req, res) => {
  const { question } = req.body;
  if (!question) {
    res.status(400).json({ error: "Please input a valid technical architect question." });
    return;
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey || geminiKey === "MY_GEMINI_API_KEY") {
    // Graceful fallback if api key is unconfigured or default placeholder
    res.status(200).json({
      answer: "### 💡 Advanced VPN Service Architect Answer (Simulated Mode)\n\n" +
        "*Oops, it looks like **GEMINI_API_KEY** remains in mock placeholder configuration at Settings > Secrets! Here is some standard Android VPN architectural wisdom context instead:*\n\n" +
        "1. **Core Android VPN Mechanism:** Android redirects full-system socket allocations onto the Virtual Network Tunnel utilizing a custom logical adapter called `tun0`. This is initialized via JNI layers starting up the Android file descriptor `vpnInterface` (`ParcelFileDescriptor`).\n" +
        "2. **Split Tunneling implementation:** This is configured programmatically within `AndroidVpnService` using `.addAllowedApplication(\"pkgName\")` or `.addDisallowedApplication(\"pkgName\")` on the standard `VpnService.Builder`. Outbound sockets originating from bypassing apps redirect securely outside downstream `tun0` routing guidelines.\n" +
        "3. **Anti-Tampering & Security checks:** Senior developers utilize binary checks to verify Superuser triggers (like probing standard system paths `/system/xbin/su`) and inspect OkHttpClient parameters securely enforcing active SSL pinning (`CertificatePinner`).\n\n" +
        "*Please configure your valid secure **GEMINI_API_KEY** inside AI Studio Secrets for a full personalized live answering interaction!*"
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: geminiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `You are a world-class senior Android Core Systems Architect and security analyst. 
    The user is developing a premium Kotlin-based Android VPN application utilizing Clean Architecture, Jetpack Compose, Room DB, Retrofit, Hilt, and V2Ray/WireGuard.
    
    Answer their technical query professionally and comprehensively, outputting fully production-ready Kotlin paradigms, secure configuration advice, or cryptographic details where relevant:
    
    User Query: "${question}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt
    });

    res.status(200).json({ answer: response.text });
  } catch (error: any) {
    console.error("Gemini Architect Service Error: ", error);
    res.status(500).json({ error: "Internal Gemini Assistant failure: " + error.message });
  }
});

// ──────────────────────────────────────────
// ANDROID PROJECT EXPORT & BUILD ARCHIVE
// ──────────────────────────────────────────
app.get("/api/android/download-project", async (req: Request, res: Response) => {
  try {
    const zip = new JSZip();

    // 1. Root settings.gradle.kts
    zip.file("settings.gradle.kts", `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        maven { url = java.net.URI("https://jitpack.io") }
    }
}
rootProject.name = "RexVpn"
include(":app")
`);

    // 2. Root build.gradle.kts
    zip.file("build.gradle.kts", `plugins {
    id("com.android.application") version "8.2.2" apply false
    id("org.jetbrains.kotlin.android") version "1.9.22" apply false
    id("com.google.dagger.hilt.android") version "2.50" apply false
}
`);

    // 3. gradle.properties
    zip.file("gradle.properties", `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.enableJetifier=true
kotlin.code.style=official
`);

    // 4. Gradle Wrapper Properties
    zip.file("gradle/wrapper/gradle-wrapper.properties", `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.2-bin.zip
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`);

    // 5. gradlew shell wrapper
    zip.file("gradlew", `#!/usr/bin/env sh
# Gradle wrapper script for REX VPN Android build
exec gradle "$@"
`);

    // 6. Complete instruction guide
    zip.file("HOW_TO_BUILD.md", `# REX VPN - Android APK & AAB Build Guide

## 📦 How to Generate Android App Bundle (.aab) for Google Play:
Open this project folder in terminal or Android Studio:
\`\`\`bash
./gradlew bundleRelease
\`\`\`
The generated App Bundle will be output to:
\`app/build/outputs/bundle/release/app-release.aab\`

---

## 📱 How to Generate APK (.apk) for Direct Device Installation:
\`\`\`bash
./gradlew assembleRelease
# Or for instant debug test:
./gradlew assembleDebug
\`\`\`
The generated APK will be output to:
\`app/build/outputs/apk/release/app-release.apk\`
\`app/build/outputs/apk/debug/app-debug.apk\`

---

## 🔑 Generate Signing Keystore:
\`\`\`bash
keytool -genkey -v -keystore rex-release.keystore -alias rexkey -keyalg RSA -keysize 2048 -validity 10000
\`\`\`
`);

    // 7. Add all production Kotlin, XML, and Gradle files from codebase
    for (const item of KOTLIN_CODEBASE) {
      zip.file(item.path, item.content);
    }

    const zipBuffer = await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
      compressionOptions: { level: 6 }
    });

    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="rexvpn-android-studio-project.zip"');
    res.setHeader("Content-Length", zipBuffer.length.toString());
    res.end(zipBuffer);
  } catch (err: any) {
    console.error("Failed to generate project archive:", err);
    res.status(500).json({ error: "Failed to generate project archive: " + err.message });
  }
});

// ──────────────────────────────────────────
// VITE OR STATIC ASSETS ROUTING
// ──────────────────────────────────────────
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`=== Android VPN Architect backend server listening on port ${PORT} ===`);
  });
}

startServer();
