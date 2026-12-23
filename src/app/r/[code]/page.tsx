import type { Metadata } from "next";
import ResumePage from "../../page";

// Tracked copy of the resume: /r/<code>, one code per job application.
// Vercel Web Analytics logs each visit under its own path, so a visit to
// /r/kaiser means someone opened the link sent with the Kaiser application.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function TrackedResumePage() {
  return <ResumePage />;
}
