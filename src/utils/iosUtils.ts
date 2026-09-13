// iOS and iPhone Compatibility Utilities for RexLink Commercial VPN

export interface IOSDeviceInfo {
  isIOS: boolean;
  isIPhone: boolean;
  isIPad: boolean;
  isStandalone: boolean;
  iosVersion: number | null;
  hasNotchOrIsland: boolean;
}

/**
 * Detect iOS environment, iPhone model features, and PWA standalone status
 */
export function getIOSDeviceInfo(): IOSDeviceInfo {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return {
      isIOS: false,
      isIPhone: false,
      isIPad: false,
      isStandalone: false,
      iosVersion: null,
      hasNotchOrIsland: false
    };
  }

  const ua = navigator.userAgent || "";
  const isIPhone = /iPhone/i.test(ua);
  const isIPad = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIPod = /iPod/i.test(ua);
  const isIOS = isIPhone || isIPad || isIPod;

  // Standalone detection (PWA added to home screen)
  const isStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
    window.matchMedia("(display-mode: standalone)").matches;

  // Extract iOS Version (e.g. 18.2 -> 18)
  let iosVersion: number | null = null;
  const match = ua.match(/OS (\d+)_(\d+)/);
  if (match && match[1]) {
    iosVersion = parseInt(match[1], 10);
  }

  // Detect devices with safe area / notch or Dynamic Island
  const hasNotchOrIsland =
    isIOS && (window.screen.height / window.screen.width > 2 || window.screen.width / window.screen.height > 2);

  return {
    isIOS,
    isIPhone,
    isIPad,
    isStandalone,
    iosVersion,
    hasNotchOrIsland
  };
}

/**
 * Generates an authentic Apple Configuration Profile (.mobileconfig) for iOS Settings -> VPN
 * Compatible with all iOS versions: iOS 12, 13, 14, 15, 16, 17, and iOS 18+.
 */
export function generateAppleMobileConfig(server: {
  name: string;
  host: string;
  port: number;
  type: string;
  username?: string;
  password?: string;
}): string {
  const profileUUID = "REXLINK-" + Math.random().toString(36).substring(2, 10).toUpperCase() + "-" + Date.now();
  const vpnUUID = "VPN-" + Math.random().toString(36).substring(2, 10).toUpperCase();

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>PayloadDisplayName</key>
    <string>RexLink VPN - ${server.name} (${server.type.toUpperCase()})</string>
    <key>PayloadDescription</key>
    <string>پروفایل رسمی اتصال امن آیفون RexLink VPN برای تمامی نسخه‌های iOS (12 تا 18+)</string>
    <key>PayloadIdentifier</key>
    <string>ir.rexlink.vpn.${server.host}</string>
    <key>PayloadOrganization</key>
    <string>RexLink Commercial Security</string>
    <key>PayloadType</key>
    <string>Configuration</string>
    <key>PayloadUUID</key>
    <string>${profileUUID}</string>
    <key>PayloadVersion</key>
    <integer>1</integer>
    <key>PayloadContent</key>
    <array>
        <dict>
            <key>PayloadType</key>
            <string>com.apple.vpn.managed</string>
            <key>PayloadVersion</key>
            <integer>1</integer>
            <key>PayloadIdentifier</key>
            <string>ir.rexlink.vpn.payload.${server.host}</string>
            <key>PayloadUUID</key>
            <string>${vpnUUID}</string>
            <key>PayloadDisplayName</key>
            <string>RexLink VPN (${server.name})</string>
            <key>UserDefinedName</key>
            <string>RexLink - ${server.name}</string>
            <key>VPNType</key>
            <string>IKEv2</string>
            <key>IKEv2</key>
            <dict>
                <key>RemoteAddress</key>
                <string>${server.host}</string>
                <key>RemoteIdentifier</key>
                <string>${server.host}</string>
                <key>LocalIdentifier</key>
                <string>${server.username || "rexlink_client"}</string>
                <key>AuthenticationMethod</key>
                <string>SharedSecret</string>
                <key>SharedSecret</key>
                <string>RexLinkSecureTunnel2025</string>
                <key>ExtendedAuthEnabled</key>
                <integer>1</integer>
                <key>AuthName</key>
                <string>${server.username || "client"}</string>
                <key>AuthPassword</key>
                <string>${server.password || "rexlink123"}</string>
                <key>DeadPeerDetectionRate</key>
                <string>Medium</string>
                <key>DisableMOBIKE</key>
                <integer>0</integer>
                <key>DisableRedirect</key>
                <integer>0</integer>
                <key>EnablePFS</key>
                <integer>1</integer>
                <key>EnableCertificateRevocationCheck</key>
                <integer>0</integer>
                <key>UseConfigurationAttributeInternalIPSubnet</key>
                <integer>0</integer>
                <key>IKESecurityAssociationParameters</key>
                <dict>
                    <key>EncryptionAlgorithm</key>
                    <string>AES-256</string>
                    <key>IntegrityAlgorithm</key>
                    <string>SHA2-256</string>
                    <key>DiffieHellmanGroup</key>
                    <integer>14</integer>
                    <key>LifeTimeInMinutes</key>
                    <integer>1440</integer>
                </dict>
                <key>ChildSecurityAssociationParameters</key>
                <dict>
                    <key>EncryptionAlgorithm</key>
                    <string>AES-256</string>
                    <key>IntegrityAlgorithm</key>
                    <string>SHA2-256</string>
                    <key>DiffieHellmanGroup</key>
                    <integer>14</integer>
                    <key>LifeTimeInMinutes</key>
                    <integer>1440</integer>
                </dict>
                <key>OnDemandEnabled</key>
                <integer>1</integer>
                <key>OnDemandRules</key>
                <array>
                    <dict>
                        <key>Action</key>
                        <string>Connect</string>
                        <key>InterfaceTypeMatch</key>
                        <string>Cellular</string>
                    </dict>
                    <dict>
                        <key>Action</key>
                        <string>Connect</string>
                        <key>InterfaceTypeMatch</key>
                        <string>WiFi</string>
                    </dict>
                </array>
            </dict>
            <key>IPv4</key>
            <dict>
                <key>OverridePrimary</key>
                <integer>1</integer>
            </dict>
            <key>Proxies</key>
            <dict>
                <key>HTTPEnable</key>
                <integer>0</integer>
                <key>HTTPSEnable</key>
                <integer>0</integer>
            </dict>
        </dict>
    </array>
</dict>
</plist>`;
}

/**
 * Triggers download of the .mobileconfig file directly in Safari / iOS
 */
export function downloadAppleMobileConfig(server: {
  name: string;
  host: string;
  port: number;
  type: string;
  username?: string;
  password?: string;
}) {
  const xml = generateAppleMobileConfig(server);
  const blob = new Blob([xml], { type: "application/x-apple-aspen-config" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `RexLink-${server.name.replace(/\s+/g, "_")}.mobileconfig`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Generate iOS Deep Links for popular App Store VPN Clients
 */
export function getIOSAppDeepLinks(subUrl: string) {
  const encodedUrl = encodeURIComponent(subUrl);
  return {
    v2box: `v2box://install-sub?url=${encodedUrl}&name=RexLink-iOS`,
    streisand: `streisand://import/${encodedUrl}`,
    shadowrocket: `shadowrocket://add/sub?url=${encodedUrl}&title=RexLink-iOS`,
    singbox: `sing-box://import-remote?url=${encodedUrl}#RexLink-iOS`,
    clash: `clash://install-config?url=${encodedUrl}&name=RexLink-iOS`,
    stash: `stash://install-config?url=${encodedUrl}&name=RexLink-iOS`
  };
}

/**
 * App Store links for iOS users
 */
export const IOS_APP_STORE_LINKS = [
  {
    id: "v2box",
    name: "V2Box - V2ray Client",
    desc: "پشتیبانی کامل از تمامی پروتکل‌های VLESS، VMess و Reality در آیفون",
    iosMinVersion: "iOS 14.0+",
    storeUrl: "https://apps.apple.com/app/v2box-v2ray-client/id6446814690",
    badge: "بسیار محبوب (رایگان)",
    icon: "Shield"
  },
  {
    id: "streisand",
    name: "Streisand",
    desc: "کلاینت فوق‌العاده سبک و پرسرعت برای دور زدن فیلترینگ شدید",
    iosMinVersion: "iOS 14.0+",
    storeUrl: "https://apps.apple.com/app/streisand/id6450534064",
    badge: "سریع و مدرن",
    icon: "Zap"
  },
  {
    id: "singbox",
    name: "Sing-box",
    desc: "پشتیبانی قدرتمند از هسته یونیورسال Sing-box و پروتکل‌های نسل جدید",
    iosMinVersion: "iOS 15.0+",
    storeUrl: "https://apps.apple.com/app/sing-box/id6451272673",
    badge: "هسته پیشرفته",
    icon: "Cpu"
  },
  {
    id: "shadowrocket",
    name: "Shadowrocket",
    desc: "کلاینت افسانه‌ای و کامل‌ترین ابزار مدیریت تونل و رول‌های هوشمند در iOS",
    iosMinVersion: "iOS 12.0+",
    storeUrl: "https://apps.apple.com/app/shadowrocket/id932747118",
    badge: "سازگار با تمامی نسخه‌های iOS",
    icon: "Rocket"
  },
  {
    id: "foxray",
    name: "FoXray",
    desc: "کلاینت بر پایه Xray-core با پشتیبانی از پروتکل‌های XTLS Reality و VLESS",
    iosMinVersion: "iOS 16.0+",
    storeUrl: "https://apps.apple.com/app/foxray/id6448898396",
    badge: "پشتیبانی از Reality",
    icon: "Globe"
  },
  {
    id: "wireguard",
    name: "WireGuard iOS",
    desc: "کلاینت رسمی و اپن‌سورس پروتکل WireGuard در اپ‌استور",
    iosMinVersion: "iOS 12.0+",
    storeUrl: "https://apps.apple.com/app/wireguard/id1451115598",
    badge: "رسمی و ایمن",
    icon: "Lock"
  }
];
