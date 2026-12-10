/**
 * store.js — High-level local data API built on IndexedDB.
 * Everything here lives on the member's device only.
 */

import { idbGet, idbSet, idbDelete } from './db';
import { encryptJson, decryptJson } from './crypto';

const KEYS = {
  session: 'msf:session',
  prefs: 'msf:prefs',
  favorites: 'msf:favorites',
};

const SESSION_TTL = 1000 * 60 * 60 * 24 * 7; // 7 days

/* ── Session ─────────────────────────────────────────────── */
export async function getSession() {
  const s = await idbGet(KEYS.session);
  if (!s || !s.expires || Date.now() > s.expires) {
    if (s) await idbDelete(KEYS.session);
    return null;
  }
  return s;
}

export async function setSession(member) {
  const session = { member, expires: Date.now() + SESSION_TTL, createdAt: Date.now() };
  await idbSet(KEYS.session, session);
  return session;
}

export async function clearSession() {
  await idbDelete(KEYS.session);
}

/* ── Preferences ─────────────────────────────────────────── */
const DEFAULT_PREFS = { theme: 'dark', accent: 'gold' };

export async function getPrefs() {
  const p = await idbGet(KEYS.prefs);
  return { ...DEFAULT_PREFS, ...(p || {}) };
}

export async function savePrefs(patch) {
  const current = await getPrefs();
  const next = { ...current, ...patch };
  await idbSet(KEYS.prefs, next);
  return next;
}

/* ── Favorites (personal memory book) ────────────────────── */
export async function getFavorites() {
  const f = await idbGet(KEYS.favorites);
  return Array.isArray(f) ? f : [];
}

export async function toggleFavorite(studentId) {
  const favs = await getFavorites();
  const id = Number(studentId);
  const exists = favs.includes(id);
  const next = exists ? favs.filter((x) => x !== id) : [...favs, id];
  await idbSet(KEYS.favorites, next);
  return { favorites: next, added: !exists };
}

export async function isFavorite(studentId) {
  const favs = await getFavorites();
  return favs.includes(Number(studentId));
}

/* ── Encrypted backup ────────────────────────────────────── */
export async function exportBackup(passphrase) {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: 'memories-stay-forever',
    prefs: await getPrefs(),
    favorites: await getFavorites(),
  };
  return encryptJson(payload, passphrase);
}

/** Remove every piece of local state (session, prefs, favourites). */
export async function clearAllData() {
  await Promise.all(Object.values(KEYS).map((key) => idbDelete(key)));
}

export async function importBackup(payload, passphrase) {
  const data = await decryptJson(payload, passphrase);
  if (data.app && data.app !== 'memories-stay-forever') {
    throw new Error('This backup is from a different app');
  }
  if (data.prefs) await idbSet(KEYS.prefs, data.prefs);
  if (Array.isArray(data.favorites)) await idbSet(KEYS.favorites, data.favorites);
  return data;
}
