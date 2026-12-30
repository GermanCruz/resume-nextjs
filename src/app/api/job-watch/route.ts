import { keyOk } from "@/lib/auth";
import { runWatch } from "@/lib/jobwatch";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Runs the job watcher once. Called every hour by .github/workflows/job-watch.yml.
// Requires WATCH_KEY. The reply lists each job board's status, so a wrong
// board name in src/data/watch-companies.ts shows up as "not_found".
export async function GET(req: Request) {
  if (!keyOk(req, "WATCH_KEY")) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return Response.json({ error: "storage_not_configured" }, { status: 503 });
  try {
    return Response.json(await runWatch(), { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ error: "watch_failed" }, { status: 500 });
  }
}
