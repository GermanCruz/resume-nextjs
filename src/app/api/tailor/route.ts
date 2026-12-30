import { keyOk } from "@/lib/auth";
import { CODE_RE } from "@/lib/hits";
import { deleteTailor, getTailor, parseTailor, setTailor } from "@/lib/tailor";

export const dynamic = "force-dynamic";

// Set what one tracked resume link shows. Requires WATCH_KEY. GET so it can be
// called from a plain link or Claude's fetch tool:
//   /api/tailor?key=...&code=<code>&company=Figure&role=Robot%20Service%20Technician
//     &headline=Robotics%20Technician%20%7C%20Tesla%20Optimus%20%7C%20Security%2B
//     &skills=Robotics%20hardware,Linux,Jira&note=optional%20line
// &show=1 returns what is stored; &delete=1 removes it (the link then shows
// the standard resume).
export async function GET(req: Request) {
  if (!keyOk(req, "WATCH_KEY")) return Response.json({ error: "unauthorized" }, { status: 401 });
  const q = new URL(req.url).searchParams;
  const code = q.get("code") || "";
  if (!CODE_RE.test(code)) return Response.json({ error: "bad_code" }, { status: 400 });
  if (q.get("show")) return Response.json({ code, tailor: await getTailor(code) });
  if (q.get("delete")) { await deleteTailor(code); return Response.json({ code, deleted: true }); }
  const t = parseTailor(Object.fromEntries(q.entries()));
  if (!t.company || !t.role) return Response.json({ error: "company_and_role_required" }, { status: 400 });
  try {
    await setTailor(code, t);
    return Response.json({ code, saved: t });
  } catch {
    return Response.json({ error: "storage_unavailable" }, { status: 503 });
  }
}
