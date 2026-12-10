/**
 * crypto.js — Web Crypto helpers.
 *
 * NOTE ON SECURITY BOUNDARY:
 * A browser-only app can never be fully tamper-proof. This module gives
 * casual privacy: passphrases are verified against PBKDF2 hashes (never
 * stored in plaintext) and local vault data can be AES-GCM encrypted with a
 * key derived from a passphrase. A determined user with the device can still
 * inspect in-memory data — this is stated honestly, not hidden.
 */

const PBKDF2_ITERATIONS = 150000;
const KEY_LENGTH_BITS = 256;

const enc = new TextEncoder();
const dec = new TextDecoder();

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function fromBase64(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/** Derive raw PBKDF2 bits (used for passphrase hashing). */
export async function deriveHashBits(passphrase, saltBytes, iterations = PBKDF2_ITERATIONS) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
    keyMaterial,
    KEY_LENGTH_BITS
  );
  return new Uint8Array(bits);
}

/** Verify a passphrase against a stored base64 salt + hash. */
export async function verifyPassphrase(passphrase, saltB64, hashB64, iterations = PBKDF2_ITERATIONS) {
  if (!passphrase || !saltB64 || !hashB64) return false;
  try {
    const bits = await deriveHashBits(passphrase, fromBase64(saltB64), iterations);
    const derived = toBase64(bits);
    // Constant-time-ish compare
    if (derived.length !== hashB64.length) return false;
    let diff = 0;
    for (let i = 0; i < derived.length; i++) {
      diff |= derived.charCodeAt(i) ^ hashB64.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

async function deriveAesKey(passphrase, saltBytes) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: KEY_LENGTH_BITS },
    false,
    ['encrypt', 'decrypt']
  );
}

/** Encrypt a JSON-serialisable object. Returns a portable payload object. */
export async function encryptJson(data, passphrase) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(JSON.stringify(data))
  );
  return {
    v: 1,
    salt: toBase64(salt),
    iv: toBase64(iv),
    data: toBase64(ciphertext),
  };
}

/** Decrypt a payload produced by encryptJson. Throws on wrong passphrase. */
export async function decryptJson(payload, passphrase) {
  if (!payload || !payload.salt || !payload.iv || !payload.data) {
    throw new Error('Malformed encrypted payload');
  }
  const salt = fromBase64(payload.salt);
  const iv = fromBase64(payload.iv);
  const key = await deriveAesKey(passphrase, salt);
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    fromBase64(payload.data)
  );
  return JSON.parse(dec.decode(plaintext));
}
