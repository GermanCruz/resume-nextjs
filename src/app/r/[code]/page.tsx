import type { Metadata } from "next";
import { headers } from "next/headers";
import { Resume } from "@/components/resume";
import { getTailor } from "@/lib/tailor";
import { recordHit } from "@/lib/hits";
import { EngagedBeacon } from "@/components/engaged-beacon";

// Tracked copy of the resume: /r/<code>, one code per job application. If a
// tailoring is stored for the code (see /api/tailor), the page is written for
// that role.
// Each visit is recorded on the server (see src/lib/hits.ts), with email
// security scanners and link previews counted separately from people.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default async function TrackedResumePage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { code } = await params;
  const query = await searchParams;
  const self = query.me === "1";
  try {
    // Never let tracking slow the page down or break it.
    await Promise.race([
      recordHit(code, await headers(), self),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
  } catch {
    // ignore
  }
  const tailor = await getTailor(code);
  return (
    <>
      <Resume tailor={tailor} />
      {!self && <EngagedBeacon code={code} />}
    </>
  );
}
