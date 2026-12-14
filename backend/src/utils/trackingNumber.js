import crypto from 'node:crypto';

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/**
 * Generates a collision-safe MS Delivery tracking number.
 * Format: MS-YYMMDD-XXXXXXXX (cryptographically random 8-char base32 suffix + date stamp).
 */
export function generateCandidateTrackingNumber(date = new Date()) {
  const yy = String(date.getUTCFullYear()).slice(-2);
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');

  const bytes = crypto.randomBytes(8);
  let suffix = '';
  for (let i = 0; i < 8; i += 1) {
    suffix += ALPHABET[bytes[i] % ALPHABET.length];
  }

  return `MS-${yy}${mm}${dd}-${suffix}`;
}

/**
 * Generates a collision-safe tracking number verified against the database,
 * with bounded retries in the rare case of collision.
 */
export async function generateUniqueTrackingNumber(existsCheckFn, maxAttempts = 8) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const candidate = generateCandidateTrackingNumber();
    const exists = await existsCheckFn(candidate);
    if (!exists) {
      return candidate;
    }
  }
  throw new Error('Unable to generate a unique tracking number after maximum attempts.');
}
