import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { IBM_Plex_Mono } from "next/font/google";

import "./globals.css";
import React from "react";
import { RESUME_DATA } from "@/data/resume-data";

export const metadata: Metadata = {
  metadataBase: new URL(RESUME_DATA.siteUrl),
  title: "German Cruz | IT Support and Robotics Technician",
  description: "Resume of German Cruz, desktop support and IT specialist in San Leandro, CA.",
};

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mono.className}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
