import { hasLink } from "@/lib/core/contact";
import { solved } from "@/lib/server/captcha";
import { checkContact } from "@/lib/server/contact";
import { sendLead } from "@/lib/server/lead";
import { readBody, reply } from "@/lib/server/request";

/**
 * Receives the finished form. Everything is checked again here, so skipping the browser checks gets
 * nobody past them. Then it goes to the sales sheet: see lib/server/lead.ts.
 */
export async function POST(req: Request) {
  const b = await readBody(req, "enquiry", 10);
  if (b instanceof Response) return b;
  const name = (b.name ?? "").trim().slice(0, 120), business = (b.business ?? "").trim().slice(0, 160);
  if (name.length < 2 || business.length < 2) return reply(400, { ok: false, error: "invalid" });
  if (hasLink(name) || hasLink(business)) return reply(400, { ok: false, errors: { [hasLink(name) ? "name" : "business"]: "link" } });
  const c = await checkContact({ phone: b.phone ?? "", email: b.email ?? "" });
  if ("errors" in c) return reply(400, { ok: false, errors: c.errors });
  // extra_details is a box people cannot see: only a program fills it in
  if (b.extra_details || !solved(b.captcha ?? "")) return reply(403, { ok: false, error: "captcha" });

  const to = process.env.NYMO_ENQUIRY_URL;
  if (!to) {
    console.warn("NYMO enquiry received but not delivered: NYMO_ENQUIRY_URL is not set");
    // On a live site nobody may be thanked for details that went nowhere. Only a local copy carries on.
    return process.env.VERCEL ? reply(503, { ok: false, error: "unavailable" }) : reply(200, { ok: true, delivered: false });
  }
  const get = (k: string, max: number) => (b[k] ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  const sent = await sendLead(to, {
    name, business, phone: c.phone, email: c.email,
    intent: get("intent", 10), page: get("source_page", 200), button: get("source_button", 80), plan: get("package", 300), campaign: get("campaign", 300),
  });
  return sent ? reply(200, { ok: true, delivered: true }) : reply(502, { ok: false, error: "unavailable" });
}
