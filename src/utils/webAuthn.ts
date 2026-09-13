// Web Authentication API (WebAuthn / FIDO2) Utility Layer for RexLink Commercial VPN

export interface WebAuthnSupportInfo {
  isSupported: boolean;
  hasPlatformAuthenticator: boolean;
  isConditionalMediationAvailable: boolean;
}

export interface BiometricVerificationResult {
  success: boolean;
  credentialId?: string;
  error?: string;
  code?: "SUCCESS" | "USER_CANCELED" | "NOT_SUPPORTED" | "IFRAME_RESTRICTED" | "HARDWARE_UNAVAILABLE" | "FAILED";
}

/**
 * Check if Web Authentication API is supported in the current browser environment
 */
export const isWebAuthnSupported = (): boolean => {
  return (
    typeof window !== "undefined" &&
    typeof window.PublicKeyCredential !== "undefined" &&
    typeof navigator !== "undefined" &&
    typeof navigator.credentials !== "undefined" &&
    typeof navigator.credentials.get === "function"
  );
};

/**
 * Check if the device has an integrated platform biometric authenticator
 * (Touch ID, Face ID, Windows Hello, Android Fingerprint/Face Unlock)
 */
export const checkPlatformAuthenticator = async (): Promise<boolean> => {
  if (!isWebAuthnSupported()) return false;
  try {
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function") {
      return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }
    return false;
  } catch (err) {
    console.warn("Error checking platform authenticator:", err);
    return false;
  }
};

/**
 * Get comprehensive WebAuthn capability report
 */
export const getWebAuthnCapabilities = async (): Promise<WebAuthnSupportInfo> => {
  const isSupported = isWebAuthnSupported();
  const hasPlatformAuthenticator = isSupported ? await checkPlatformAuthenticator() : false;
  
  let isConditionalMediationAvailable = false;
  if (
    isSupported &&
    typeof (PublicKeyCredential as any).isConditionalMediationAvailable === "function"
  ) {
    try {
      isConditionalMediationAvailable = await (PublicKeyCredential as any).isConditionalMediationAvailable();
    } catch {
      isConditionalMediationAvailable = false;
    }
  }

  return {
    isSupported,
    hasPlatformAuthenticator,
    isConditionalMediationAvailable
  };
};

/**
 * Helper to generate random 32-byte cryptographic challenge
 */
export const generateCryptoChallenge = (): Uint8Array => {
  const challenge = new Uint8Array(32);
  if (typeof window !== "undefined" && window.crypto) {
    window.crypto.getRandomValues(challenge);
  } else {
    for (let i = 0; i < 32; i++) {
      challenge[i] = Math.floor(Math.random() * 256);
    }
  }
  return challenge;
};

/**
 * Helper to convert string or Uint8Array to Base64URL string
 */
export const bufferToBase64Url = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

/**
 * Helper to convert Base64URL string back to Uint8Array
 */
export const base64UrlToBuffer = (base64url: string): Uint8Array => {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  const padded = pad ? base64 + "=".repeat(4 - pad) : base64;
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

/**
 * Register a platform biometric passkey credential for the user
 */
export const registerBiometricPasskey = async (
  userId: string,
  userName: string,
  userDisplayName?: string
): Promise<BiometricVerificationResult> => {
  if (!isWebAuthnSupported()) {
    return {
      success: false,
      code: "NOT_SUPPORTED",
      error: "مرورگر شما از Web Authentication API پشتیبانی نمی‌کند."
    };
  }

  try {
    const challenge = generateCryptoChallenge();
    const encoder = new TextEncoder();
    const userBuffer = encoder.encode(userId || "rex_user");

    // Get clean hostname
    const rpId = window.location.hostname || "localhost";

    const createOptions: CredentialCreationOptions = {
      publicKey: {
        challenge,
        rp: {
          name: "RexLink Commercial VPN",
          id: rpId
        },
        user: {
          id: userBuffer,
          name: userName || "rex_user",
          displayName: userDisplayName || userName || "RexLink VPN User"
        },
        pubKeyCredParams: [
          { alg: -7, type: "public-key" },  // ES256
          { alg: -257, type: "public-key" } // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform", // Enforces platform biometric (TouchID, FaceID, Windows Hello, Android Biometrics)
          userVerification: "required",        // Requires biometric or screen PIN
          residentKey: "preferred"
        },
        timeout: 60000,
        attestation: "none"
      }
    };

    const credential = (await navigator.credentials.create(createOptions)) as PublicKeyCredential | null;

    if (!credential) {
      return {
        success: false,
        code: "FAILED",
        error: "تأییدیه بیومتریک توسط سیستم ایجاد نشد."
      };
    }

    const credId = bufferToBase64Url(credential.rawId);
    // Persist locally for instant lookup
    try {
      localStorage.setItem(`rexvpn_cred_${userId}`, credId);
    } catch (e) {}

    return {
      success: true,
      credentialId: credId,
      code: "SUCCESS"
    };
  } catch (err: any) {
    console.error("WebAuthn Create Error:", err);
    return parseWebAuthnError(err);
  }
};

/**
 * Authenticate and verify biometric presence using the Web Authentication API
 */
export const verifyBiometricAssertion = async (
  userId: string,
  fallbackToEnroll: boolean = true
): Promise<BiometricVerificationResult> => {
  if (!isWebAuthnSupported()) {
    return {
      success: false,
      code: "NOT_SUPPORTED",
      error: "Web Authentication API در این مرورگر یا محیط در دسترس نیست."
    };
  }

  const storedCredId = localStorage.getItem(`rexvpn_cred_${userId}`);

  try {
    const challenge = generateCryptoChallenge();
    const rpId = window.location.hostname || "localhost";

    const getOptions: CredentialRequestOptions = {
      publicKey: {
        challenge,
        rpId,
        userVerification: "required", // Critical: forces biometric user verification
        timeout: 60000
      }
    };

    if (storedCredId) {
      try {
        const rawId = base64UrlToBuffer(storedCredId);
        getOptions.publicKey!.allowCredentials = [
          {
            id: rawId,
            type: "public-key",
            transports: ["internal"]
          }
        ];
      } catch (e) {
        console.warn("Invalid stored credential buffer, proceeding with discoverable search", e);
      }
    }

    const assertion = (await navigator.credentials.get(getOptions)) as PublicKeyCredential | null;

    if (assertion) {
      const verifiedId = bufferToBase64Url(assertion.rawId);
      try {
        localStorage.setItem(`rexvpn_cred_${userId}`, verifiedId);
      } catch (e) {}
      return {
        success: true,
        credentialId: verifiedId,
        code: "SUCCESS"
      };
    }

    return {
      success: false,
      code: "FAILED",
      error: "اطلاعات اعتبارسنجی بیومتریک دریافت نشد."
    };
  } catch (err: any) {
    console.error("WebAuthn Get Error:", err);

    // If no credential was found or user needs to register biometric passkey first:
    if (
      fallbackToEnroll &&
      (err.name === "InvalidStateError" ||
        err.name === "NotFoundError" ||
        !storedCredId)
    ) {
      // Prompt enrollment via create
      return await registerBiometricPasskey(userId, userId);
    }

    return parseWebAuthnError(err);
  }
};

/**
 * Standardize WebAuthn error codes into clear Persian diagnostics
 */
export const parseWebAuthnError = (err: any): BiometricVerificationResult => {
  const errName = err?.name || "";
  const errMsg = err?.message || "";

  if (errName === "NotAllowedError") {
    if (errMsg.toLowerCase().includes("permission") || errMsg.toLowerCase().includes("feature policy") || errMsg.toLowerCase().includes("iframe")) {
      return {
        success: false,
        code: "IFRAME_RESTRICTED",
        error: "دسترسی بیومتریک در فریم امنیتی مرورگر محدود شده است. می‌توانید از تأیید امن سریع استفاده کنید."
      };
    }
    return {
      success: false,
      code: "USER_CANCELED",
      error: "درخواست تأیید اثر انگشت / چهره توسط کاربر یا سیستم لغو شد."
    };
  }

  if (errName === "SecurityError") {
    return {
      success: false,
      code: "IFRAME_RESTRICTED",
      error: "محدودیت امنیتی دامنه یا سند (Security Policy). نیاز به دامنه امن HTTPS یا پنجره مجزا."
    };
  }

  if (errName === "AbortError") {
    return {
      success: false,
      code: "USER_CANCELED",
      error: "عملیات اسکن بیومتریک متوقف گردید."
    };
  }

  if (errName === "NotSupportedError") {
    return {
      success: false,
      code: "NOT_SUPPORTED",
      error: "سخت‌افزار بیومتریک یا الگوریتم درخواستی در این سیستم پشتیبانی نمی‌شود."
    };
  }

  return {
    success: false,
    code: "FAILED",
    error: errMsg || "خطای ناشناخته در ارتباط با حسگر بیومتریک سیستم."
  };
};
