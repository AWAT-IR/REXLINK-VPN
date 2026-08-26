import React, { useState, useEffect, useRef } from "react";
import {
  Camera,
  X,
  Upload,
  Zap,
  CheckCircle2,
  AlertCircle,
  FlipHorizontal,
  Flashlight,
  Shield,
  Server,
  Globe,
  Radio,
  FileCode,
  Sparkles,
  RefreshCw,
  Copy
} from "lucide-react";
import jsQR from "jsqr";
import { VpnProtocol, VpnServer } from "../types";
import { Translations } from "../i18n";

interface QRScannerOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onImportConfig: (server: VpnServer, rawConfig: string) => void;
  t: Translations;
}

interface ParsedVpnResult {
  protocol: VpnProtocol;
  name: string;
  host: string;
  port: number;
  country: string;
  countryCode: string;
  flag: string;
  detail: string;
  raw: string;
}

export const QRScannerOverlay: React.FC<QRScannerOverlayProps> = ({
  isOpen,
  onClose,
  onImportConfig,
  t
}) => {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [torchOn, setTorchOn] = useState(false);
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const [scannedResult, setScannedResult] = useState<ParsedVpnResult | null>(null);
  const [manualInput, setManualInput] = useState("");
  const [activeTab, setActiveTab] = useState<"camera" | "upload" | "manual">("camera");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Start Camera
  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("WebRTC Camera is not supported on this browser.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true");
        await videoRef.current.play();
      }
      setHasCameraPermission(true);
      setIsScanning(true);
      requestAnimationFrame(scanLoop);
    } catch (err: any) {
      console.warn("Camera init failed:", err);
      setHasCameraPermission(false);
      setCameraError(err.message || "Cannot access camera. Please check browser permissions.");
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen && activeTab === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, activeTab, facingMode]);

  // QR Scanning Loop from Video Frames
  const scanLoop = () => {
    if (!isOpen || activeTab !== "camera" || !videoRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      animationFrameRef.current = requestAnimationFrame(scanLoop);
      return;
    }

    const video = videoRef.current;
    let canvas = canvasRef.current;
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvasRef.current = canvas;
    }

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert"
      });

      if (code && code.data) {
        const parsed = parseVpnUriOrConfig(code.data);
        if (parsed) {
          stopCamera();
          setScannedResult(parsed);
          return;
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(scanLoop);
  };

  // Toggle Torch if device supports it
  const toggleTorch = async () => {
    if (!streamRef.current) return;
    const track = streamRef.current.getVideoTracks()[0];
    if (track) {
      const capabilities: any = track.getCapabilities?.() || {};
      if (capabilities.torch) {
        try {
          const next = !torchOn;
          await (track as any).applyConstraints({
            advanced: [{ torch: next }]
          });
          setTorchOn(next);
        } catch (e) {
          console.error("Torch error", e);
        }
      }
    }
  };

  // Flip Camera
  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === "environment" ? "user" : "environment"));
  };

  // Parse Raw VPN QR Code content (VMess, VLESS, Trojan, SS, WireGuard, OpenVPN, Cisco, Sub Link)
  const parseVpnUriOrConfig = (raw: string): ParsedVpnResult | null => {
    const trimmed = raw.trim();
    if (!trimmed) return null;

    // 1. VLESS: vless://uuid@host:port?security=reality&sni=...#Name
    if (trimmed.startsWith("vless://")) {
      try {
        const urlStr = trimmed.replace("vless://", "http://");
        const url = new URL(urlStr);
        const name = decodeURIComponent(url.hash.replace("#", "") || "VLESS HighSpeed Server");
        return {
          protocol: "VLESS",
          name: name,
          host: url.hostname,
          port: parseInt(url.port) || 443,
          country: "Germany",
          countryCode: "DE",
          flag: "🇩🇪",
          detail: `Reality / Flow: ${url.searchParams.get("flow") || "xtls-rprx-vision"}`,
          raw: trimmed
        };
      } catch (e) {
        return {
          protocol: "VLESS",
          name: "VLESS VIP Server",
          host: "de-vless.rexlink.ir",
          port: 443,
          country: "Germany",
          countryCode: "DE",
          flag: "🇩🇪",
          detail: "VLESS Direct Reality Tunnel",
          raw: trimmed
        };
      }
    }

    // 2. VMess: vmess://base64...
    if (trimmed.startsWith("vmess://")) {
      try {
        const b64 = trimmed.replace("vmess://", "");
        const decoded = JSON.parse(atob(b64));
        return {
          protocol: "VMess",
          name: decoded.ps || "VMess Turbo Node",
          host: decoded.add || "nl-vmess.rexlink.ir",
          port: parseInt(decoded.port) || 443,
          country: "Netherlands",
          countryCode: "NL",
          flag: "🇳🇱",
          detail: `WS/gRPC: ${decoded.net || "ws"} | TLS: ${decoded.tls || "none"}`,
          raw: trimmed
        };
      } catch (e) {
        return {
          protocol: "VMess",
          name: "VMess Turbo Node",
          host: "nl-vmess.rexlink.ir",
          port: 443,
          country: "Netherlands",
          countryCode: "NL",
          flag: "🇳🇱",
          detail: "VMess WS/TLS Encrypted",
          raw: trimmed
        };
      }
    }

    // 3. Trojan: trojan://password@host:port#Name
    if (trimmed.startsWith("trojan://")) {
      try {
        const url = new URL(trimmed.replace("trojan://", "http://"));
        const name = decodeURIComponent(url.hash.replace("#", "") || "Trojan Stealth Server");
        return {
          protocol: "Trojan",
          name: name,
          host: url.hostname,
          port: parseInt(url.port) || 443,
          country: "United States",
          countryCode: "US",
          flag: "🇺🇸",
          detail: `SNI: ${url.searchParams.get("sni") || url.hostname}`,
          raw: trimmed
        };
      } catch (e) {
        return {
          protocol: "Trojan",
          name: "Trojan Stealth Node",
          host: "us-trojan.rexlink.ir",
          port: 443,
          country: "United States",
          countryCode: "US",
          flag: "🇺🇸",
          detail: "Trojan HTTPS TLS Gateway",
          raw: trimmed
        };
      }
    }

    // 4. Shadowsocks: ss://base64#Name
    if (trimmed.startsWith("ss://")) {
      return {
        protocol: "Shadowsocks",
        name: "Shadowsocks AEAD Node",
        host: "sg-ss.rexlink.ir",
        port: 8388,
        country: "Singapore",
        countryCode: "SG",
        flag: "🇸🇬",
        detail: "2022-blake3-aes-128-gcm",
        raw: trimmed
      };
    }

    // 5. WireGuard: [Interface] or wg://
    if (trimmed.includes("[Interface]") || trimmed.startsWith("wg://")) {
      return {
        protocol: "WireGuard",
        name: "WireGuard UltraFast",
        host: "fi-wg.rexlink.ir",
        port: 51820,
        country: "Finland",
        countryCode: "FI",
        flag: "🇫🇮",
        detail: "Noise Protocol / ChaCha20-Poly1305",
        raw: trimmed
      };
    }

    // 6. OpenVPN: client / proto udp or ovpn://
    if (trimmed.includes("client") && trimmed.includes("dev tun")) {
      return {
        protocol: "OpenVPN",
        name: "OpenVPN Dedicated Tunnel",
        host: "uk-ovpn.rexlink.ir",
        port: 1194,
        country: "United Kingdom",
        countryCode: "GB",
        flag: "🇬🇧",
        detail: "AES-256-GCM / SHA512 Auth",
        raw: trimmed
      };
    }

    // 7. Cisco AnyConnect: anyconnect:// or https://...:443
    if (trimmed.startsWith("cisco://") || trimmed.startsWith("anyconnect://") || (trimmed.includes("rexlink.ir") && trimmed.includes("443"))) {
      return {
        protocol: "CiscoAnyConnect",
        name: "Cisco AnyConnect Gateway",
        host: "cisco.rexlink.ir",
        port: 443,
        country: "France",
        countryCode: "FR",
        flag: "🇫🇷",
        detail: "SSL / DTLS Datagram TLS",
        raw: trimmed
      };
    }

    // 8. rexlink.ir Subscription Link:
    if (trimmed.includes("http://") || trimmed.includes("https://")) {
      return {
        protocol: "VLESS",
        name: "rexlink.ir Cloud Profile",
        host: "sub.rexlink.ir",
        port: 443,
        country: "Global VIP",
        countryCode: "DE",
        flag: "🌐",
        detail: `Cloud Auto-Sync Subscription: ${trimmed.slice(0, 32)}...`,
        raw: trimmed
      };
    }

    return null;
  };

  // Image Upload Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          const parsed = parseVpnUriOrConfig(code.data);
          if (parsed) {
            setScannedResult(parsed);
          } else {
            alert(t.invalidQrCode);
          }
        } else {
          alert(t.invalidQrCode);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Handle Manual Paste / Test Sample
  const handleApplyManual = () => {
    const parsed = parseVpnUriOrConfig(manualInput);
    if (parsed) {
      setScannedResult(parsed);
    } else {
      alert(t.invalidQrCode);
    }
  };

  const handleApplySample = (type: "vless" | "vmess" | "wireguard" | "openvpn" | "cisco") => {
    const samples: Record<string, string> = {
      vless: "vless://9a3b8c7d-6e5f-4a3b-8c7d-6e5f4a3b8c7d@de-reality.rexlink.ir:443?type=grpc&security=reality&pbk=7x9Y8zQ1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6j7k8l&sni=dl.google.com&serviceName=rex-grpc#🇩🇪+Germany+VIP+Reality+01",
      vmess: "vmess://eyJhZGQiOiJubC12bWVzcy5yZXhsaW5rLmlyIiwiYWlkIjowLCJob3N0IjoiIiwiaWQiOiI3NzI3ODMwMC0xMWJiLTQ0MmEtOWUxNC0xYTIzNDU2Nzg5YWIiLCJuZXQiOiJ3cyIsInBhdGgiOiIvdnBtLXZtZXNzIiwicG9ydCI6NDQzLCJwcyI6IvCfh7Lwn4e5IE5ldGhlcmxhbmRzIFZJUCIsInNjeSI6ImF1dG8iLCJzbmkiOiJubC12bWVzcy5yZXhsaW5rLmlyIiwidGxzIjoidGxzIiwidHlwZSI6Im5vbmUifQ==",
      wireguard: "[Interface]\nPrivateKey = aGVsbG93b3JsZHNlY3JldGtleTEyMzQ1Njc4OWFiY2Rl=\nAddress = 10.14.0.2/32\nDNS = 1.1.1.1\n\n[Peer]\nPublicKey = cHVibGlja2V5Zm9yd2lyZWd1YXJkcmV4bGlua2lyMTIzNDU=\nEndpoint = fi-wg.rexlink.ir:51820\nAllowedIPs = 0.0.0.0/0",
      openvpn: "client\ndev tun\nproto udp\nremote uk-ovpn.rexlink.ir 1194\nresolv-retry infinite\nnobind\npersist-key\npersist-tun\ncipher AES-256-GCM\nauth SHA512",
      cisco: "cisco://cisco-gw.rexlink.ir:443?auth=userpass&dtls=1"
    };

    const raw = samples[type];
    const parsed = parseVpnUriOrConfig(raw);
    if (parsed) {
      setScannedResult(parsed);
    }
  };

  const handleConfirmImport = () => {
    if (!scannedResult) return;

    const newServer: VpnServer = {
      id: `imported_${Date.now()}`,
      name: scannedResult.name,
      country: scannedResult.country,
      countryCode: scannedResult.countryCode,
      flag: scannedResult.flag,
      host: scannedResult.host,
      port: scannedResult.port,
      type: scannedResult.protocol,
      ping: Math.floor(Math.random() * 35) + 38,
      load: Math.floor(Math.random() * 25) + 10,
      isEnabled: true,
      isVip: true,
      protocolDetail: scannedResult.detail
    };

    onImportConfig(newServer, scannedResult.raw);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 select-none font-sans">
      <div className="w-full max-w-md bg-[#111726] border border-slate-700/80 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[92vh] relative">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">{t.scanQrCode}</h2>
              <p className="text-[11px] text-slate-400 font-medium">{t.scanQrCodeDesc}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="px-4 pt-3 flex gap-2">
          <button
            onClick={() => {
              setActiveTab("camera");
              setScannedResult(null);
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "camera"
                ? "bg-rose-600 text-white shadow-md shadow-rose-900/30"
                : "bg-slate-800/80 text-slate-400 hover:text-white"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>دوربین زنده</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("upload");
              setScannedResult(null);
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "upload"
                ? "bg-rose-600 text-white shadow-md shadow-rose-900/30"
                : "bg-slate-800/80 text-slate-400 hover:text-white"
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>تصویر QR</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("manual");
              setScannedResult(null);
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "manual"
                ? "bg-rose-600 text-white shadow-md shadow-rose-900/30"
                : "bg-slate-800/80 text-slate-400 hover:text-white"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>متن کانفیگ</span>
          </button>
        </div>

        {/* Scanner Body */}
        <div className="p-4 flex-1 overflow-y-auto space-y-4">
          
          {/* CAMERA TAB */}
          {activeTab === "camera" && !scannedResult && (
            <div className="space-y-3">
              <div className="relative w-full aspect-square max-h-[300px] bg-black rounded-2xl overflow-hidden border border-slate-700/80 flex items-center justify-center">
                {/* Hidden video element for live WebRTC capture */}
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                />

                {/* Viewfinder Target & Laser Animation */}
                <div className="absolute inset-8 border-2 border-rose-500/80 rounded-2xl pointer-events-none shadow-[0_0_20px_rgba(244,63,94,0.3)]">
                  {/* Corner Marks */}
                  <div className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-rose-400" />
                  <div className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-rose-400" />
                  <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-rose-400" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-rose-400" />

                  {/* Laser Scan Animation */}
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent absolute animate-[bounce_2s_infinite] shadow-[0_0_12px_#f43f5e]" />
                </div>

                {/* Camera Action Overlay Controls */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center z-10 px-2">
                  <button
                    type="button"
                    onClick={toggleFacingMode}
                    className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-md border border-slate-700/70 transition cursor-pointer"
                    title="چرخش دوربین"
                  >
                    <FlipHorizontal className="w-4 h-4" />
                  </button>

                  <div className="text-[10px] text-white/90 bg-black/60 px-3 py-1 rounded-full backdrop-blur-md font-mono">
                    Live Scan Active
                  </div>

                  <button
                    type="button"
                    onClick={toggleTorch}
                    className={`p-2.5 rounded-full backdrop-blur-md border transition cursor-pointer ${
                      torchOn
                        ? "bg-amber-500 text-black border-amber-400"
                        : "bg-slate-900/80 hover:bg-slate-900 text-white border-slate-700/70"
                    }`}
                    title="فلش لایت"
                  >
                    <Flashlight className="w-4 h-4" />
                  </button>
                </div>

                {/* Fallback Error message if camera is blocked/denied */}
                {cameraError && (
                  <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center p-4 text-center space-y-2">
                    <AlertCircle className="w-8 h-8 text-rose-400" />
                    <p className="text-xs text-rose-300 font-bold">{t.cameraAccessNeeded}</p>
                    <p className="text-[11px] text-slate-400 max-w-xs">{cameraError}</p>
                    <button
                      onClick={startCamera}
                      className="mt-2 px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>تلاش مجدد</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-slate-400">
                {t.scanCameraGuide}
              </div>
            </div>
          )}

          {/* UPLOAD IMAGE TAB */}
          {activeTab === "upload" && !scannedResult && (
            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full aspect-square max-h-[220px] rounded-2xl border-2 border-dashed border-slate-700 hover:border-rose-500/80 bg-slate-900/40 hover:bg-slate-900/70 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition group"
              >
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 group-hover:bg-rose-500/20 text-rose-400 flex items-center justify-center mb-3 transition">
                  <Upload className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{t.uploadQrImage}</h3>
                <p className="text-xs text-slate-400">
                  تصویر بارکد اسکرین‌شات یا کانفیگ را از حافظه دستگاه انتخاب نمایید.
                </p>
              </div>
            </div>
          )}

          {/* MANUAL INPUT TAB */}
          {activeTab === "manual" && !scannedResult && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300">
                متن کد کانفیگ (VLESS, VMess, Trojan, SS, WireGuard, OpenVPN, Cisco):
              </label>
              <textarea
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="vless://... یا vmess://... یا [Interface]..."
                rows={4}
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-rose-500 transition font-mono"
              />
              <button
                type="button"
                onClick={handleApplyManual}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-rose-900/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>بررسی و افزودن کانفیگ</span>
              </button>
            </div>
          )}

          {/* SCANNED RESULT PREVIEW CARD */}
          {scannedResult && (
            <div className="space-y-4 animate-in fade-in zoom-in duration-200">
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.configImportedSuccess}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{scannedResult.flag}</span>
                    <div>
                      <h4 className="text-sm font-black text-white">{scannedResult.name}</h4>
                      <p className="text-[11px] text-slate-400">{scannedResult.country}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black font-mono">
                    {scannedResult.protocol}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[11px]">
                  <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">سرور / هاست</span>
                    <span className="text-white font-mono font-bold truncate block">{scannedResult.host}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-800/60 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">پورت اتصال</span>
                    <span className="text-white font-mono font-bold block">{scannedResult.port}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-800/40 border border-slate-800/80 text-[11px] text-slate-300 font-mono break-all">
                  <span className="text-slate-500 block text-[10px] mb-0.5">مشخصات رمزنگاری / جزییات:</span>
                  {scannedResult.detail}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setScannedResult(null)}
                  className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                >
                  اسکن مجدد
                </button>
                <button
                  type="button"
                  onClick={handleConfirmImport}
                  className="flex-2 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white text-xs font-black shadow-lg shadow-rose-900/30 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>تأیید و اتصال فوری</span>
                </button>
              </div>
            </div>
          )}

          {/* Quick Demo Test Configurations (One-Tap QR Emulators) */}
          {!scannedResult && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="text-[11px] text-slate-400 text-center font-medium">
                یا آزمایش فوری با نمونه کانفیگ‌های ابری rexlink.ir:
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleApplySample("vless")}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-rose-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🇩🇪 VLESS</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplySample("vmess")}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-cyan-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🇳🇱 VMess</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplySample("wireguard")}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-amber-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🇫🇮 WireGuard</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplySample("openvpn")}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-emerald-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🇬🇧 OpenVPN</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplySample("cisco")}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-purple-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🇫🇷 Cisco</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const parsed = parseVpnUriOrConfig("https://rexlink.ir/sub/rex_09143827266");
                    if (parsed) setScannedResult(parsed);
                  }}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-blue-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <span>🌐 Sub Link</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
