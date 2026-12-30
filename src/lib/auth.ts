import { timingSafeEqual } from "crypto";

// Constant-time check of a secret passed as ?key=... or "Authorization: Bearer ...".
export function keyOk(req: Request, envName: string) {
  const want = process.env[envName] || "";
  if (want.length < 16) return false;
  const url = new URL(req.url);
  const auth = req.headers.get("authorization") || "";
  const got = url.searchParams.get("key") || (auth.startsWith("Bearer ") ? auth.slice(7) : "");
  return got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
