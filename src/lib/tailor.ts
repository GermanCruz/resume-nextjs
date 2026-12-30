import { del, get, put } from "@vercel/blob";
import { CODE_RE } from "@/lib/hits";

// What a tracked resume link (/r/<code>) shows for one application: the role
// and company it was sent for, a headline matching that role, and the skills
// from the posting that German has, listed first. Stored as a small private blob.
export type Tailor = { company: string; role: string; headline: string; skills: string[]; note: string };

const path = (code: string) => `tailor/${code}.json`;
const clean = (s: unknown, n: number) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

export function parseTailor(input: Record<string, unknown>): Tailor {
  const skills = Array.isArray(input.skills) ? input.skills : String(input.skills ?? "").split(",");
  return {
    company: clean(input.company, 80),
    role: clean(input.role, 120),
    headline: clean(input.headline, 140),
    skills: skills.map((s) => clean(s, 40)).filter(Boolean).slice(0, 12),
    note: clean(input.note, 400),
  };
}

export async function getTailor(code: string): Promise<Tailor | null> {
  if (!CODE_RE.test(code) || !process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const res = await get(path(code), { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return parseTailor(JSON.parse(await new Response(res.stream).text()));
  } catch {
    return null;
  }
}

export async function setTailor(code: string, t: Tailor) {
  await put(path(code), JSON.stringify(t), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
}

export async function deleteTailor(code: string) {
  try {
    const res = await get(path(code), { access: "private", useCache: false });
    if (res && res.statusCode === 200) await del(res.blob.url);
  } catch {
    // already gone
  }
}
