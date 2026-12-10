import { describe, expect, it } from 'vitest';
import { encryptJson, decryptJson, deriveHashBits, verifyPassphrase } from './crypto';

const b64 = (bytes) => Buffer.from(bytes).toString('base64');

describe('encrypted backups', () => {
  it('round-trips JSON with the correct passphrase', async () => {
    const payload = { app: 'memories-stay-forever', favorites: [1, 4, 9], prefs: { theme: 'dark' } };
    const encrypted = await encryptJson(payload, 'correct horse battery staple');

    expect(encrypted).toMatchObject({ v: 1 });
    expect(encrypted.data).toBeTruthy();

    const decrypted = await decryptJson(encrypted, 'correct horse battery staple');
    expect(decrypted).toEqual(payload);
  });

  it('rejects a wrong passphrase', async () => {
    const encrypted = await encryptJson({ ok: true }, 'right-pass');
    await expect(decryptJson(encrypted, 'wrong-pass')).rejects.toBeTruthy();
  });

  it('rejects malformed payloads', async () => {
    await expect(decryptJson({}, 'anything')).rejects.toThrow(/Malformed/);
  });
});

describe('passphrase hashing', () => {
  it('verifies a matching passphrase', async () => {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const bits = await deriveHashBits('Aarav-KR-2026!vault', salt);
    const ok = await verifyPassphrase('Aarav-KR-2026!vault', b64(salt), b64(bits));
    expect(ok).toBe(true);
  });

  it('rejects a non-matching passphrase', async () => {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const bits = await deriveHashBits('Aarav-KR-2026!vault', salt);
    const ok = await verifyPassphrase('not-the-pass', b64(salt), b64(bits));
    expect(ok).toBe(false);
  });

  it('returns false for missing inputs', async () => {
    expect(await verifyPassphrase('', null, null)).toBe(false);
  });
});
