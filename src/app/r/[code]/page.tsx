import type { Metadata } from "next";
import { headers } from "next/headers";
import ResumePage from "../../page";
import { recordHit } from "@/lib/hits";
import { EngagedBeacon } from "@/components/engaged-beacon";

// Tracked copy of the resume: /r/<code>, one code per job application.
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
  return (
    <>
      <ResumePage />
      {!self && <EngagedBeacon code={code} />}
    </>
  );
}
