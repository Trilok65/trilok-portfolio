import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const adminSessionCookieName = "admin_session";
export const adminSessionDurationSeconds = 8 * 60 * 60;

function getSigningKey() {
  const password = process.env.ADMIN_PASSWORD;
  return password ? createHash("sha256").update(password).digest() : null;
}

function signatureFor(expiration, key) {
  return createHmac("sha256", key).update(String(expiration)).digest("hex");
}

export function createAdminSessionValue(expiration) {
  const key = getSigningKey();

  if (!key) {
    throw new Error("Admin authentication is not configured.");
  }

  return `${expiration}.${signatureFor(expiration, key)}`;
}

export function hasValidAdminSession(value) {
  const key = getSigningKey();
  const [expirationText, signature] = (value || "").split(".");
  const expiration = Number(expirationText);

  if (!key || !Number.isSafeInteger(expiration) || expiration <= Date.now() || !/^[a-f0-9]{64}$/.test(signature || "")) {
    return false;
  }

  const expected = Buffer.from(signatureFor(expiration, key), "hex");
  return timingSafeEqual(Buffer.from(signature, "hex"), expected);
}
