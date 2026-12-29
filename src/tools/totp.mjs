import crypto from "node:crypto";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

/**
 * Decode an RFC 4648 Base32 secret (spaces, hyphens, lowercase, and '=' padding tolerated).
 */
export function decodeBase32(input) {
  const cleaned = String(input || "")
    .toUpperCase()
    .replace(/[\s\-=]+/g, "");
  if (!cleaned || !/^[A-Z2-7]+$/.test(cleaned)) {
    throw new Error("Invalid Base32 secret (expected characters A-Z and 2-7).");
  }
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (let i = 0; i < cleaned.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

/**
 * Compute an RFC 6238 HMAC-SHA1 TOTP code entirely in memory (no persistence, no network, no logging).
 */
export function computeTotpAt(key, counter, digits = 6) {
  const buf = Buffer.alloc(8);
  const high = Math.floor(counter / 0x100000000);
  const low = counter >>> 0;
  buf.writeUInt32BE(high, 0);
  buf.writeUInt32BE(low, 4);
  const hmac = crypto.createHmac("sha1", key).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(binary % 10 ** digits).padStart(digits, "0");
}

export function generateTotpCode(secret, nowMs = Date.now(), period = 30, digits = 6) {
  const key = decodeBase32(secret);
  const epochSec = Math.floor(nowMs / 1000);
  const counter = Math.floor(epochSec / period);
  const remainingSeconds = period - (epochSec % period);
  return {
    code: computeTotpAt(key, counter, digits),
    nextCode: computeTotpAt(key, counter + 1, digits),
    remainingSeconds,
    period,
  };
}
