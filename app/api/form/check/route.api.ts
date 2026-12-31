import { checkContact } from "@/lib/server/contact";
import { readBody, reply } from "@/lib/server/request";

/** Checks the phone number and email address while the visitor is still on the form */
export async function POST(req: Request) {
  const b = await readBody(req, "check", 60);
  if (b instanceof Response) return b;
  const r = await checkContact(b);
  return "errors" in r ? reply(400, { ok: false, errors: r.errors }) : reply(200, { ok: true });
}
