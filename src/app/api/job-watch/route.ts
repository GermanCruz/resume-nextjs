import { keyOk } from "@/lib/auth";
import { lastRunAt, runWatch } from "@/lib/jobwatch";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MIN_GAP_MS = 25 * 60 * 1000;

// Runs the job watcher once. Called every hour by .github/workflows/job-watch.yml,
// which needs no secret: without WATCH_KEY the run is allowed at most once every
// 25 minutes (it only reads public job boards, so that is safe) and the reply
// is a short summary. With WATCH_KEY it always runs and also lists each job
// board's status, so a wrong board name in src/data/watch-companies.ts shows
// up as "not_found".
export async function GET(req: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return Response.json({ error: "storage_not_configured" }, { status: 503 });
  const admin = keyOk(req, "WATCH_KEY");
  try {
    if (!admin) {
      const last = await lastRunAt();
      if (last && Date.now() - Date.parse(last) < MIN_GAP_MS) return Response.json({ skipped: "ran_recently", lastRun: last }, { headers: { "cache-control": "no-store" } });
    }
    const r = await runWatch();
    const failing = Object.values(r.boards).filter((v) => !v.startsWith("ok")).length;
    const body = admin ? r : { ranAt: r.ranAt, firstRun: r.firstRun, newMatches: r.newMatches, worthALook: r.worthALook, boardsFailing: failing };
    return Response.json(body, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ error: "watch_failed" }, { status: 500 });
  }
}
