import type { Metadata } from "next";
import QRCode from "qrcode";
import { CODE_RE } from "@/lib/hits";
import { RESUME_DATA } from "@/data/resume-data";

// A printable QR code for one tracked resume link (/r/<code>), for hiring
// fairs and other events: print it on a resume or a small card, and each
// scan is counted for that event in the Job Search Ledger.
export const metadata: Metadata = { robots: { index: false, follow: false }, title: "Resume QR code" };

export default async function QrPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!CODE_RE.test(code)) return <main className="retro"><p>Unknown link.</p></main>;
  const url = `${RESUME_DATA.siteUrl}/r/${code}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
  return (
    <main className="retro" style={{ maxWidth: 420, textAlign: "center" }}>
      <div style={{ width: 260, margin: "24px auto 8px" }} dangerouslySetInnerHTML={{ __html: svg }} />
      <p><strong>{RESUME_DATA.name}</strong></p>
      <p className="muted">IT Support and Robotics Technician · scan for my resume</p>
      <p className="muted" style={{ fontSize: 12, wordBreak: "break-all" }}>{url}</p>
    </main>
  );
}
