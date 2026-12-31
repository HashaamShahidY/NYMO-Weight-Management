import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Our side of the "I am not a robot" box (lib/core/captcha.js). We pick a secret number, send its
 * hash with a signature, and the browser has to find the number again. Same as nymo_captcha_*() in
 * wordpress/theme/form-checks.php.
 *
 * The signature needs a secret that every server instance shares and that is not in this public
 * repository: the webhook address is one. While it is not set, enquiries are not delivered anyway.
 */
const MAX = 200_000, MINUTES = 15;
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const sign = (salt: string, challenge: string) =>
  createHmac("sha256", "nymo-captcha:" + (process.env.NYMO_ENQUIRY_URL || "local")).update(salt + "|" + challenge).digest("hex").slice(0, 32);

export function newPuzzle() {
  const salt = `${randomBytes(8).toString("hex")}.${Math.floor(Date.now() / 1000) + MINUTES * 60}.`;
  const challenge = sha(salt + randomInt(MAX + 1));
  return { salt, challenge, max: MAX, sig: sign(salt, challenge) };
}

// Answers already used. In memory, so per server instance: the time limit covers the rest
const used = new Map<string, number>();

/** True once for each right answer that is still in time */
export function solved(answer: string): boolean {
  const m = /^([0-9a-f]{16}\.(\d{10})\.)(\d{1,6})\.([0-9a-f]{32})$/.exec(answer), now = Date.now() / 1000;
  if (!m || Number(m[2]) < now || Number(m[2]) > now + MINUTES * 60 + 60) return false;
  if (!timingSafeEqual(Buffer.from(sign(m[1], sha(m[1] + m[3]))), Buffer.from(m[4]))) return false;
  if (used.size > 5000) for (const [k, until] of used) if (until < now) used.delete(k);
  if (used.has(m[1])) return false;
  used.set(m[1], Number(m[2]));
  return true;
}
