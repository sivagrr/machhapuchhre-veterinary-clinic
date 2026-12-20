const encoder = new TextEncoder();

export async function verifyAdminPassword(password: string, stored: string): Promise<boolean> {
  const [roundsText, saltHex, hashHex] = stored.split(":");
  const rounds = Number(roundsText);
  if (!Number.isInteger(rounds) || rounds < 100_000 || !saltHex || !hashHex || saltHex.length % 2 || hashHex.length % 2) return false;
  const salt = Uint8Array.from(saltHex.match(/../g) ?? [], (byte) => parseInt(byte, 16));
  const expected = Uint8Array.from(hashHex.match(/../g) ?? [], (byte) => parseInt(byte, 16));
  if (salt.length < 16 || expected.length !== 32) return false;
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const actual = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: rounds, hash: "SHA-256" }, key, 256));
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= expected[i] ^ actual[i];
  return difference === 0;
}
