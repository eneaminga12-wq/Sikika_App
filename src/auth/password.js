const ITERATIONS = 120000;
const KEY_BITS = 256;

function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const clean = String(hex || "");
  const bytes = new Uint8Array(clean.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(clean.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

function randomSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

async function derive(password, saltHex) {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: hexToBytes(saltHex),
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    material,
    KEY_BITS,
  );
  return bytesToHex(new Uint8Array(bits));
}

function sameHash(left, right) {
  const a = String(left || "");
  const b = String(right || "");
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}

export async function hashPassword(password) {
  const passwordSalt = randomSalt();
  const passwordHash = await derive(password, passwordSalt);
  return { passwordSalt, passwordHash, passwordIterations: ITERATIONS };
}

export async function verifyPassword(password, account) {
  if (!account?.passwordHash || !account?.passwordSalt) return false;
  const candidate = await derive(password, account.passwordSalt);
  return sameHash(candidate, account.passwordHash);
}

export function withoutPassword(account) {
  if (!account || typeof account !== "object") return account;
  const { password, ...rest } = account;
  return rest;
}
