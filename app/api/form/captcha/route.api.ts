import { newPuzzle } from "@/lib/server/captcha";
import { readBody, reply } from "@/lib/server/request";

/** A new puzzle for the "I am not a robot" box */
export async function POST(req: Request) {
  const b = await readBody(req, "captcha", 30);
  return b instanceof Response ? b : reply(200, { ok: true, ...newPuzzle() });
}
