import { AdminServerNode, UserProfile, VpnProtocol, VpnPlan } from "../types";

export type AdminActiveTab = 
  | "overview" 
  | "nodes" 
  | "users" 
  | "plans" 
  | "orders" 
  | "routing" 
  | "protocols" 
  | "broadcast" 
  | "backup" 
  | "logs";

export interface AdminOrder {
  id: string;
  invoiceNumber: string;
  username: string;
  phone: string;
  planName: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  status: "COMPLETED" | "PENDING" | "FAILED";
  trackingCode: string;
  date: string;
}

export interface AdminBroadcast {
  id: string;
  title: string;
  message: string;
  severity: "info" | "success" | "warning" | "urgent";
  active: boolean;
  targetAudience: "ALL" | "VIP" | "PRO";
  createdAt: string;
}

export interface AdminRoutingConfig {
  bypassIranIps: boolean;
  bypassDomesticBanks: boolean;
  blockAdvertisements: boolean;
  blockMalware: boolean;
  blockTorrents: boolean;
  dnsServerPrimary: string;
  dnsServerSecondary: string;
  cleanBrowsing: boolean;
  customDirectDomains: string[];
  customBlockedDomains: string[];
  activeSnilist: string[];
}

export interface AdminOverviewStats {
  success: boolean;
  totalNodes: number;
  onlineNodes: number;
  totalUsers: number;
  activeUsers: number;
  totalBandwidthUsedGb: number;
  totalActiveConnections: number;
  protocolDistribution: {
    openvpn: number;
    cisco: number;
    v2ray: number;
    wireguard: number;
    shadowsocks: number;
  };
  laravelVersion?: string;
  filamentVersion?: string;
  serverLoadAvg?: string;
  timestamp?: string;
}
