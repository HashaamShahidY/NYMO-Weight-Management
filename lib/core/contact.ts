/**
 * Format checks for the phone number and email address on the demo form.
 * Used in the browser (as people type) and again on the server, so both always agree.
 * The WordPress theme has the same rules in wordpress/theme/form-checks.php: change both together.
 */
export type PhoneResult = { e164: string; national: string; mobile: boolean } | { error: "phone_format" | "phone_country" | "phone_premium" | "phone_fake" };

/** UK numbers however people write them: 07700 900123, +44 (0)7700 900123, 0044 7700 900123 */
export function parsePhone(input: string): PhoneResult {
  const raw = String(input || "").trim();
  if (!/^\+?[\d\s().\-]+$/.test(raw)) return { error: "phone_format" };
  let n = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (n.startsWith("+")) {
    if (!n.startsWith("+44")) return { error: "phone_country" };
    n = n.slice(3).replace(/^0/, "");
  } else if (n.startsWith("0")) n = n.slice(1);
  else return { error: "phone_format" };
  // Personal (070), pager (076) and higher-rate numbers: NYMO should not be calling these back
  if (/^(9|8[47]|70|76(?!24))/.test(n) && n.length === 10) return { error: "phone_premium" };
  const mobile = /^7([1-57-9]\d{8}|624\d{6})$/.test(n);
  const other = /^(1[1-9]\d{7,8}|2[03489]\d{8}|3[0347]\d{8}|5[56]\d{8}|80[08]\d{6,7})$/.test(n);
  if (!mobile && !other) return { error: "phone_format" };
  if (DRAMA.test(n) || MADE_UP.test(n)) return { error: "phone_fake" };
  return { e164: "+44" + n, national: "0" + n, mobile };
}

// Ofcom keeps these numbers for films and examples, so they never ring anywhere
const DRAMA = /^(7700900\d{3}|1632960\d{3}|2079460\d{3}|1(13|14|15|16|17|21|31|41|51|61)4960\d{3}|1914980\d{3}|2896496\d{3}|2920180\d{3}|8081570\d{3}|3069990\d{3})$/;
// 07777 777777, 07123 456789 ...
const MADE_UP = /^(7(\d)\2{7,}|[12]\d(\d)\3{6,}|7123456789|7987654321|1234567890|1234567891|2012345678)$/;

export function validEmail(input: string): boolean {
  const v = String(input || "").trim();
  if (v.length > 160) return false;
  const at = v.lastIndexOf("@"), local = v.slice(0, at), domain = v.slice(at + 1);
  if (at < 1 || local.length > 64) return false;
  if (!/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(local)) return false;
  return /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,24}|xn--[a-z0-9-]{2,59})$/i.test(domain);
}

/** "" when the address looks right, or the reason it does not. Whether the domain takes email: lib/server/contact.ts */
export function checkEmail(input: string): "" | "email_format" | "email_temp" | "email_fake" {
  const v = String(input || "").trim().toLowerCase(), at = v.lastIndexOf("@"), domain = v.slice(at + 1);
  if (!validEmail(v)) return "email_format";
  if (THROWAWAY.some((d) => domain === d || domain.endsWith("." + d))) return "email_temp";
  if (/^(test(ing|er)?|asdf+|asdfgh\w*|qwerty|fake|none|noemail|no-?reply)\d*$/.test(v.slice(0, at)) || /^(example\.(com|org|net|co\.uk)|test\.com|your(company|clinic)\.co\.uk)$/.test(domain)) return "email_fake";
  return "";
}
// Inboxes that delete themselves, so nobody could reply
const THROWAWAY = ["mailinator.com", "guerrillamail.com", "guerrillamail.net", "guerrillamail.org", "sharklasers.com", "grr.la", "10minutemail.com", "10minutemail.net", "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmail.net", "tempail.com", "throwawaymail.com", "yopmail.com", "yopmail.net", "yopmail.fr", "getnada.com", "nada.email", "trashmail.com", "trashmail.de", "maildrop.cc", "dispostable.com", "fakeinbox.com", "mintemail.com", "mohmal.com", "emailondeck.com", "moakt.com", "mytemp.email", "spamgourmet.com", "mailnesia.com", "mail.tm", "discard.email", "tempr.email", "burnermail.io", "minuteinbox.com", "inboxkitten.com", "spam4.me", "mailcatch.com"];

/** Spam usually puts a web link in the name; people do not */
export const hasLink = (v: string) => /https?:|www\.|:\/\/|\[url|<a\s/i.test(v);

const COMMON = ["gmail.com", "googlemail.com", "hotmail.com", "hotmail.co.uk", "outlook.com", "yahoo.com", "yahoo.co.uk", "icloud.com", "btinternet.com", "live.co.uk", "nhs.net"];
// Real providers that are one letter away from a bigger one: not typing mistakes
const REAL = ["ymail.com", "mail.com", "email.com", "live.com", "me.com", "aol.com", "nhs.uk"];

/** One slip away from a well-known provider (gmial.com, hotmail.con)? Returns the corrected address. */
export function suggestEmail(input: string): string {
  const v = String(input || "").trim(), at = v.lastIndexOf("@"), dom = v.slice(at + 1).toLowerCase();
  if (at < 1 || COMMON.includes(dom) || REAL.includes(dom)) return "";
  const hit = COMMON.find((c) => oneSlip(dom, c));
  return hit ? v.slice(0, at + 1) + hit : "";
}

/** One letter added, missing, wrong, or two neighbours swapped */
function oneSlip(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || (x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

/** What the form says for each reason the browser or the server turns a value down */
export const CONTACT_ERRORS: Record<string, string> = {
  phone_format: "Enter a full UK telephone number, like 07700 900123 or 0330 088 7169",
  phone_country: "Enter a UK telephone number, starting with 0 or +44",
  phone_premium: "Enter a standard mobile or landline number. We cannot use premium, 084, 087 or 070 numbers",
  phone_fake: "That looks like an example number. Enter the number we can call you on",
  email_format: "Enter an email address in the correct format, like name@company.co.uk",
  email_domain: "Check the part after the @. That address cannot receive email",
  email_temp: "Enter your usual email address. We cannot reply to a temporary one",
  email_fake: "That looks like an example address. Enter the address we can reply to",
  link: "Enter this without a web link",
  captcha: "Tick the box to show you are not a robot",
};
