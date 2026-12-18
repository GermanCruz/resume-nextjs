import { ImageResponse } from "next/og";
import { RESUME_DATA } from "@/data/resume-data";

export const alt = `${RESUME_DATA.name}, IT Support and Robotics Technician`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#ffffff",
          color: "#0f172a",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700 }}>{RESUME_DATA.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#334155" }}>
          IT Support and Robotics Technician
        </div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#15803d" }}>
          {`${RESUME_DATA.location} · CompTIA Security+ · Open to new roles`}
        </div>
      </div>
    ),
    size,
  );
}
