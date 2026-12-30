import { keyOk } from "@/lib/auth";
import { recentMatches } from "@/lib/jobwatch";

export const dynamic = "force-dynamic";

// Jobs the watcher found since ?since=<ISO time> (default: the last 2 days),
// for the Job Search Ledger's nightly import. Requires WATCH_KEY.
// Add &min=<fit> to keep only jobs scoring at least that (0-10).
export async function GET(req: Request) {
  if (!keyOk(req, "WATCH_KEY")) return Response.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(req.url);
  const since = url.searchParams.get("since") || new Date(Date.now() - 2 * 864e5).toISOString();
  const min = Number(url.searchParams.get("min") || 0);
  if (Number.isNaN(Date.parse(since))) return Response.json({ error: "bad_since" }, { status: 400 });
  try {
    const { lastRun, jobs } = await recentMatches(new Date(since).toISOString());
    const out = jobs.filter((j) => j.fit >= min).sort((a, b) => b.fit - a.fit || (b.payMaxHr ?? 0) - (a.payMaxHr ?? 0));
    return Response.json({ lastRun, since, count: out.length, jobs: out }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ error: "storage_unavailable" }, { status: 503 });
  }
}
