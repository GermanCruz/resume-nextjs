import { timingSafeEqual } from "crypto";
import { summarize } from "@/lib/hits";

export const dynamic = "force-dynamic";

// Visit counts per tracked code, for the Job Search Ledger's nightly sync.
// Requires ?key=<HITS_KEY>.
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key") || "";
  const want = process.env.HITS_KEY || "";
  const ok = want.length > 0 && key.length === want.length && timingSafeEqual(Buffer.from(key), Buffer.from(want));
  if (!ok) return Response.json({ error: "unauthorized" }, { status: 401 });
  try {
    return Response.json(await summarize(), { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return Response.json({ error: "storage_unavailable" }, { status: 503 });
  }
}
