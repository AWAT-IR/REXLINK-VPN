export type VpnProtocol = "VMess" | "VLESS" | "Trojan" | "Shadowsocks" | "WireGuard" | "OpenVPN" | "CiscoAnyConnect";

export interface VpnServer {
  id: string;
  name: string;
  country: string;
  countryCode: string; // e.g., "US", "DE", "JP", "NL", "SG", "TR", "IR"
  flag: string; // Emoji flag e.g., "🇺🇸"
  host: string;
  port: number;
  type: VpnProtocol;
  ping: number; // latencies in milliseconds
  load?: number;
  isPremium?: boolean;
  isVip?: boolean;
  isEnabled: boolean;
  protocolDetail?: string; // VMess uuid, WireGuard public-key, Shadowsocks cipher, OpenVPN profile, Cisco AnyConnect gateway
  protocolsSupported?: VpnProtocol[];
}

export interface VpnConfig {
  id: string;
  name: string;
  rawConfig: string; // Dynamic configuration (VMess JSON string, WireGuard Conf block, OpenVPN .ovpn, Cisco XML profile)
  type: VpnProtocol;
  expiresAt: string;
}

export interface VpnPlan {
  id: string;
  name: string;
  price: number;
  durationMonths?: number;
  durationDays?: number;
  trafficGb?: number;
  deviceLimit?: number;
  isPopular?: boolean;
  features: string[];
}

export type Plan = VpnPlan;

export interface PurchaseOrder {
  id: string;
  planName: string;
  amount: number;
  purchaseDate: string;
  expirationDate: string;
  paymentMethod: string;
  status: "Completed" | "Pending" | "Failed";
  couponUsed?: string;
  invoiceNumber: string;
}

export interface LogItem {
  id: string;
  timestamp: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "SYSTEM" | "ERROR";
  url: string;
  status: number;
  latency: number;
  payload?: string;
  response?: string;
}

export interface SystemConfig {
  maintenanceMode: boolean;
  forceUpdateVersion: string;
  currentAppVersion: string;
  pushNotificationTitle: string;
  pushNotificationBody: string;
}

export interface UserProfile {
  id: string;
  username: string;
  phone: string;
  email: string;
  planName: string;
  totalTrafficGb: number;
  usedTrafficMb: number;
  expireDate: string;
  daysRemaining: number;
  subscriptionUrl: string;
  token: string;
  isLoggedIn: boolean;
  hasActiveSubscription?: boolean;
  serverAccessTier: "FREE" | "PRO" | "VIP";
  isAdmin?: boolean;
  role?: "ADMIN" | "USER";
  createdAt?: string;
  allowedProtocols?: VpnProtocol[];
  multiUserLimit?: number;
  status?: "ACTIVE" | "EXPIRED" | "BANNED";
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: UserProfile;
  token?: string;
}

export interface AdminServerNode {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  flag: string;
  ipAddress: string;
  domain: string;
  status: "ONLINE" | "MAINTENANCE" | "OFFLINE";
  cpuUsage: number;
  ramUsage: number;
  bandwidthUsageGb: number;
  bandwidthTotalGb: number;
  activeConnections: number;
  openvpn: {
    enabled: boolean;
    udpPort: number;
    tcpPort: number;
    cipher: string;
    auth: string;
  };
  cisco: {
    enabled: boolean;
    port: number;
    dtlsEnabled: boolean;
    certName: string;
  };
  v2ray: {
    enabled: boolean;
    vlessPort: number;
    vmessPort: number;
    trojanPort: number;
    realityEnabled: boolean;
    sni: string;
  };
  wireguard: {
    enabled: boolean;
    port: number;
    publicKey: string;
  };
  shadowsocks: {
    enabled: boolean;
    port: number;
    method: string;
  };
}

export interface AdminProtocolConfig {
  openvpn: {
    defaultUdpPort: number;
    defaultTcpPort: number;
    cipher: string;
    dnsServers: string[];
    mtu: number;
    sampleOvpnConfig: string;
  };
  cisco: {
    defaultPort: number;
    dtlsPort: number;
    serverCert: string;
    authMethod: string;
    sampleOcservConfig: string;
  };
  v2ray: {
    coreVersion: string;
    realitySni: string;
    realityPublicKey: string;
    trojanSecret: string;
    wsPath: string;
    sampleXrayConfig: string;
  };
}

