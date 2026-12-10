/**
 * access.js — Member passphrases.
 *
 * Passphrases are NEVER stored in plaintext. Each entry holds a random salt
 * and a PBKDF2-SHA256 hash (150,000 iterations). To add or rotate a member,
 * generate a new entry from the repository root:
 *
 *     node scripts/generate-pass.js "Member Name" "their-passphrase" "Student"
 *
 * then paste the printed object into `accessEntries` below.
 *
 * IMPORTANT
 * - Never write the plaintext passphrase in this file, a comment, or the
 *   README section that ships with the site. This file is bundled into the
 *   JavaScript delivered to every visitor.
 * - Because this is a static front-end, the hashes are public. Use long,
 *   unique passphrases (12+ characters, mixed case, numbers, symbols) and
 *   rotate them if the site is shared widely.
 */

export const PBKDF2_ITERATIONS = 150000;

export const accessEntries = [
  {
    name: 'Batch Shared',
    role: 'Shared access',
    shared: true,
    salt: 'OQa7zJEVa9msiv17tuzRig==',
    hash: 'ed/UP9Za0w2kUw9ODtcdCGPHdVylyLAaKqDRHBZONaw=',
  },
  {
    name: 'Aarav Krishnamurthy',
    role: 'Student',
    salt: 'JCpZ6rR7/IvH+0rLpZQqhg==',
    hash: 'Q+tWGz7HOK63PHCK0M+HspTdwiZobE9RlHZ+ipeTD0k=',
  },
  {
    name: 'Priya Sundaram',
    role: 'Student',
    salt: 'BqXxH77kRRJtxx4jP2d2Yg==',
    hash: 'bM2Ljh8Mz4yUS6lpXouQ16DIf/njc90r5mpfZPLVDec=',
  },
  {
    name: 'Karthik Rajan',
    role: 'Student',
    salt: 'Qwr8Qu9/IpyaGFXokUdQwg==',
    hash: 'LQgotsH18RaN2CjwHb37xgI6Q5JBUJRhbHzWQU+Y9eQ=',
  },
  {
    name: 'Guest',
    role: 'Guest',
    salt: 'lG0w7KSGPYs5HitsUJVOww==',
    hash: 'iEH9n8jH/1imlWTd+fS+xN+rqb71/tIZR/Rm5ZBRmcc=',
  },
];

/**
 * Public demo pass shown on the login screen.
 *
 * This is the Guest pass ON PURPOSE: it lets anyone preview the template.
 * It is the only pass that may appear in the UI, and it is the only pass
 * that is safe to publish. Every real member pass must stay private — never
 * put one here, in a comment, or in the README.
 */
export const demoHint = 'Guest-2026!welcome';
