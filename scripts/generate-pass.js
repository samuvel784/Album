#!/usr/bin/env node
/**
 * generate-pass.js — Create a membership pass entry for src/data/access.js
 *
 * Usage:
 *   node scripts/generate-pass.js "Member Name" "their-passphrase" ["Role"]
 *
 * Copy the printed object into the `accessEntries` array in
 * frontend/src/data/access.js.
 */

const crypto = require('crypto');

const [, , name, passphrase, role = 'Student'] = process.argv;

if (!name || !passphrase) {
  console.error('Usage: node scripts/generate-pass.js "Member Name" "their-passphrase" ["Role"]');
  process.exit(1);
}

const ITERATIONS = 150000;
const salt = crypto.randomBytes(16);
const hash = crypto.pbkdf2Sync(passphrase, salt, ITERATIONS, 32, 'sha256');

const entry = {
  name,
  role,
  salt: salt.toString('base64'),
  hash: hash.toString('base64'),
};

console.log('\nAdd this to accessEntries in frontend/src/data/access.js:\n');
console.log(JSON.stringify(entry, null, 2));
console.log('');
