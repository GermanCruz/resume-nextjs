import { headers } from "next/headers";
import { CODE_RE, recordHit } from "@/lib/hits";
import { notify } from "@/lib/notify";
import { getTailor } from "@/lib/tailor";

export const dynamic = "force-dynamic";

// Sent by the tracked resume page after it has been open and visible for a
// few seconds in a real browser. Email scanners and link previews almost
// never get this far, so this is the strongest "a person read it" signal.
export async function POST(req: Request) {
  try {
    const { code } = JSON.parse((await req.text()) || "{}");
    if (typeof code === "string" && CODE_RE.test(code)) {
      const kind = await recordHit(code, await headers(), false, true);
      // A person has had the tracked resume open for a few seconds: a good
      // moment to follow up, so alert German's phone.
      if (kind === "engaged" && !code.startsWith("ci-") && code !== "setup-check") {
        const t = await getTailor(code);
        await notify("Someone is reading your resume", t ? `${t.role} at ${t.company} (link ${code})` : `Tracked link ${code}`);
      }
    }
  } catch {
    // ignore malformed beacons
  }
  return new Response(null, { status: 204 });
}
