import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 90, background: "linear-gradient(130deg, #fff 25%, #e8f1ff 100%)", color: "#0f172a" }}>
      <div style={{ display: "flex", fontSize: 41, fontWeight: 700 }}>JM<span style={{ color: "#2563eb" }}>.</span></div>
      <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 32, letterSpacing: "-5px" }}>{portfolio.name}<span style={{ color: "#2563eb" }}>.</span></div>
      <div style={{ display: "flex", fontSize: 39, fontWeight: 600, color: "#2563eb", marginTop: 9 }}>{portfolio.title}</div>
      <div style={{ display: "flex", fontSize: 22, color: "#475569", marginTop: 32 }}>{portfolio.location}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
