import { randomBytes, pbkdf2Sync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 14) {
  console.error("Usage: node scripts/create-admin-credentials.mjs \"a-long-private-password\"");
  process.exit(1);
}
const rounds = 210000;
const salt = randomBytes(16);
const hash = pbkdf2Sync(password, salt, rounds, 32, "sha256");
console.log(`ADMIN_PASSWORD_HASH=${rounds}:${salt.toString("hex")}:${hash.toString("hex")}`);
console.log(`AUTH_SECRET=${randomBytes(32).toString("base64url")}`);
