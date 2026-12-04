import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// Built once at export time to out/og.png. A route handler is used instead of
// the opengraph-image convention because that one exports a file without an
// extension, which GitHub Pages would serve as application/octet-stream.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0b0b0c",
          color: "#f4f4f5",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#93c5fd" }}>{profile.role}</div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#a1a1aa" }}>
          {`Backend · Full-stack · DevOps · ${profile.location}`}
        </div>
        <div style={{ fontSize: 26, marginTop: 48, color: "#a1a1aa" }}>czhi-heng.github.io</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
