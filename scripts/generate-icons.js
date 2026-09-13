import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Generate an SVG brand icon
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B5CF6"/>
      <stop offset="50%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#4C1D95"/>
    </linearGradient>
    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#7C3AED" flood-opacity="0.4"/>
    </filter>
  </defs>
  <!-- Background with iOS squircle effect -->
  <rect width="512" height="512" rx="120" fill="url(#grad1)"/>
  
  <!-- Outer glowing ring -->
  <circle cx="256" cy="256" r="170" fill="none" stroke="#FFFFFF" stroke-opacity="0.15" stroke-width="4" />
  
  <!-- Central Shield -->
  <g filter="url(#glow)">
    <path d="M256 100 L370 155 V270 C370 345 320 405 256 430 C192 405 142 345 142 270 V155 Z" fill="url(#shieldGrad)" />
    <!-- Shield Inner highlight -->
    <path d="M256 125 L346 168 V265 C346 325 306 375 256 398 C206 375 166 325 166 265 V168 Z" fill="#0B0F19" fill-opacity="0.4" />
  </g>
  
  <!-- Glowing Keyhole / Bolt -->
  <path d="M256 185 L285 245 H255 L265 315 L225 255 H250 Z" fill="#FFFFFF" />
  
  <!-- Brand text badge -->
  <text x="256" y="475" text-anchor="middle" fill="#E2E8F0" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="800" letter-spacing="4">REXLINK</text>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgContent, 'utf8');

// Function to generate raw uncompressed PNG buffer using standard node zlib
function createSolidPng(width, height, r, g, b, a = 255) {
  // Simple valid PNG generator
  function crc32(buf) {
    let table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    let crc = 0 ^ (-1);
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
    }
    return (crc ^ (-1)) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const combined = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(combined), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace
  const ihdrChunk = makeChunk('IHDR', ihdr);

  // Scanlines with purple gradient & shield silhouette
  const stride = width * 4;
  const rawData = Buffer.alloc((stride + 1) * height);

  const cx = width / 2;
  const cy = height / 2;
  const rCircle = width * 0.44;

  for (let y = 0; y < height; y++) {
    const rowOffset = y * (stride + 1);
    rawData[rowOffset] = 0; // filter byte: none

    const tY = y / height;

    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * 4;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Base gradient purple #7C3AED to #4C1D95
      let pr = Math.round(124 * (1 - tY * 0.5));
      let pg = Math.round(58 * (1 - tY * 0.4));
      let pb = Math.round(237 * (1 - tY * 0.35));
      let pa = 255;

      // Inner shield / accent cyan #06B6D4
      if (Math.abs(dx) < width * 0.22 && dy > -height * 0.22 && dy < height * 0.22) {
        if (Math.abs(dx) < (width * 0.22) * (1 - Math.max(0, dy) / (height * 0.3))) {
          pr = 6;
          pg = 182;
          pb = 212;
        }
      }

      rawData[pxOffset] = pr;
      rawData[pxOffset + 1] = pg;
      rawData[pxOffset + 2] = pb;
      rawData[pxOffset + 3] = pa;
    }
  }

  const deflated = zlib.deflateSync(rawData);
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([sig, ihdrChunk, idatChunk, iendChunk]);
}

// Write icons
const icon180 = createSolidPng(180, 180, 124, 58, 237);
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), icon180);
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon-precomposed.png'), icon180);

const icon192 = createSolidPng(192, 192, 124, 58, 237);
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), icon192);

const icon512 = createSolidPng(512, 512, 124, 58, 237);
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), icon512);
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), icon512);

console.log('Successfully generated iOS Apple Touch Icons, PWA Icons, and SVG!');
