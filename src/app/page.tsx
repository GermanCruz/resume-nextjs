import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { Resume } from "@/components/resume";

const TITLE = `${RESUME_DATA.name} | IT Support and Robotics Technician`;

export const metadata: Metadata = {
  metadataBase: new URL(RESUME_DATA.siteUrl),
  title: TITLE,
  description: RESUME_DATA.about,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: RESUME_DATA.about,
    url: "/",
    siteName: RESUME_DATA.name,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: RESUME_DATA.about,
  },
};

export default function Page() {
  return <Resume />;
}
