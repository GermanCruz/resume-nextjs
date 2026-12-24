import { headers } from "next/headers";
import { CODE_RE, recordHit } from "@/lib/hits";

export const dynamic = "force-dynamic";

// Sent by the tracked resume page after it has been open and visible for a
// few seconds in a real browser. Email scanners and link previews almost
// never get this far, so this is the strongest "a person read it" signal.
export async function POST(req: Request) {
  try {
    const { code } = JSON.parse((await req.text()) || "{}");
    if (typeof code === "string" && CODE_RE.test(code)) await recordHit(code, await headers(), false, true);
  } catch {
    // ignore malformed beacons
  }
  return new Response(null, { status: 204 });
}
