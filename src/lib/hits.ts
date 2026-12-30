import { list, put } from "@vercel/blob";
import { createHash } from "crypto";

// One small private blob per visit to /r/<code>. Everything needed for
// counting lives in the pathname, so reading back is a single list() call:
//   hits/<code>/<yyyymmddThhmmssZ>_<kind>_<country>_<visitor>.json
// No IP address is stored; <visitor> is a salted hash used only to count
// distinct visitors.

const SCANNER =
  /bot|crawl|spider|preview|scan|proofpoint|mimecast|barracuda|safelinks|microsoft office|ms-office|outlook|headless|phantom|python|curl|wget|go-http|java\/|okhttp|axios|node-fetch|undici|slack|discord|whatsapp|telegram|linkedin|facebookexternalhit|skype|teams|feedfetcher|validator|monitor|uptime|lighthouse/i;

export type HitKind = "person" | "scanner" | "self" | "engaged";

export const CODE_RE = /^[a-z0-9-]{1,60}$/;

export function classify(h: Headers, self: boolean): HitKind {
  if (self) return "self";
  const ua = h.get("user-agent") || "";
  const purpose = `${h.get("purpose") || ""} ${h.get("sec-purpose") || ""}`;
  if (!ua || SCANNER.test(ua) || /prefetch|prerender/i.test(purpose)) return "scanner";
  if (!h.get("accept-language")) return "scanner";
  return "person";
}

export async function recordHit(code: string, h: Headers, self = false, engaged = false): Promise<HitKind | null> {
  if (!CODE_RE.test(code) || !process.env.BLOB_READ_WRITE_TOKEN) return null;
  const base = classify(h, self);
  if (engaged && base !== "person") return null;
  const kind: HitKind = engaged ? "engaged" : base;
  const country = (h.get("x-vercel-ip-country") || "xx").toLowerCase().replace(/[^a-z]/g, "").slice(0, 2) || "xx";
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim();
  const visitor = createHash("sha256")
    .update(`${process.env.HITS_SALT || "salt"}|${ip}|${h.get("user-agent") || ""}`)
    .digest("hex")
    .slice(0, 10);
  // One record per visitor, kind and hour: repeat visits (or a flood) in the
  // same hour overwrite it, which caps how much any one client can write.
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 11) + "0000Z";
  const body = JSON.stringify({
    code,
    kind,
    at: new Date().toISOString(),
    country,
    city: decodeURIComponent(h.get("x-vercel-ip-city") || "").slice(0, 60),
    ua: (h.get("user-agent") || "").slice(0, 300),
    referer: (h.get("referer") || "").slice(0, 200),
  });
  await put(`hits/${code}/${stamp}_${kind}_${country}_${visitor}.json`, body, {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return kind;
}

type CodeStats = {
  engaged: number;
  person: number;
  scanner: number;
  self: number;
  visitors: number;
  first: string | null;
  last: string | null;
  countries: string[];
};

const PATH_RE = /^hits\/([a-z0-9-]+)\/(\d{8}T\d{6}Z)_(person|scanner|self|engaged)_([a-z]{2})_([0-9a-f]{10})\.json$/;
const toIso = (s: string) => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T${s.slice(9, 11)}:${s.slice(11, 13)}:${s.slice(13, 15)}Z`;

export async function summarize() {
  const codes: Record<string, CodeStats & { _v: Set<string>; _c: Set<string> }> = {};
  let cursor: string | undefined;
  let total = 0;
  do {
    const page = await list({ prefix: "hits/", cursor, limit: 1000 });
    for (const b of page.blobs) {
      const m = PATH_RE.exec(b.pathname);
      if (!m) continue;
      total++;
      const [, code, stamp, kind, country, visitor] = m;
      const c = (codes[code] ||= { engaged: 0, person: 0, scanner: 0, self: 0, visitors: 0, first: null, last: null, countries: [], _v: new Set(), _c: new Set() });
      c[kind as HitKind]++;
      if (kind === "person") {
        c._v.add(visitor);
        c._c.add(country);
        const at = toIso(stamp);
        if (!c.first || at < c.first) c.first = at;
        if (!c.last || at > c.last) c.last = at;
      }
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const out: Record<string, CodeStats> = {};
  for (const [code, { _v, _c, ...rest }] of Object.entries(codes)) out[code] = { ...rest, visitors: _v.size, countries: Array.from(_c) };
  return { generatedAt: new Date().toISOString(), totalHits: total, codes: out };
}
