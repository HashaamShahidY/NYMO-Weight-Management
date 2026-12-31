import { resolve4, resolve6, resolveMx } from "node:dns/promises";
import { CONTACT_ERRORS, checkEmail, parsePhone } from "@/lib/core/contact";

/**
 * Is the phone number and email address right? The browser has already asked the same questions
 * (lib/core/contact.ts); only the server can also see whether a domain receives email.
 * Values that are missing altogether are skipped, so one field can be checked on its own.
 */
export async function checkContact(b: { phone?: string; email?: string }): Promise<{ phone: string; email: string } | { errors: Record<string, string> }> {
  const errors: Record<string, keyof typeof CONTACT_ERRORS> = {};
  let phone = "";
  const email = (b.email ?? "").trim().toLowerCase();
  if (b.phone !== undefined) {
    const p = parsePhone(b.phone);
    if ("error" in p) errors.phone = p.error; else phone = p.e164;
  }
  if (b.email !== undefined) {
    const bad = checkEmail(email);
    if (bad) errors.email = bad; else if (!(await receivesEmail(email.split("@")[1]))) errors.email = "email_domain";
  }
  return Object.keys(errors).length ? { errors } : { phone, email };
}

/** False only when DNS says for certain that the domain takes no email; a DNS hiccup never blocks anyone */
async function receivesEmail(domain: string): Promise<boolean> {
  const none = (e: unknown) => ["ENOTFOUND", "ENODATA"].includes((e as { code?: string }).code ?? "");
  const lookup = async () => {
    try { return (await resolveMx(domain)).some((m) => m.exchange && m.exchange !== "."); } catch (e) { if (!none(e)) return true; }
    for (const find of [resolve4, resolve6]) {
      try { if ((await find(domain)).length) return true; } catch (e) { if (!none(e)) return true; }
    }
    return false;
  };
  return Promise.race([lookup(), new Promise<boolean>((r) => setTimeout(() => r(true), 3000))]);
}
