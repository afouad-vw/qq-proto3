// The sharing image for the landing page (Landing Page Brief: title, description and image so links preview).
// Colours come from the token file; the text is the page's own headline and descriptor.
import { ImageResponse } from "next/og";
import tokens from "../../../tokens/tokens.json";
import { HERO } from "@/landing/content";

export const alt = "QuidQuo: capital formation, run with your own specialised team of AI agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const c = tokens.color;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: c.carbon.value, color: c.bone.value }}>
        <div style={{ display: "flex", fontSize: 40, letterSpacing: -1 }}>QuidQuo <span style={{ marginLeft: 18, fontSize: 26, opacity: 0.8, alignSelf: "center" }}>{HERO.descriptor}</span></div>
        <div style={{ display: "flex", fontSize: 66, lineHeight: 1.1, maxWidth: 980 }}>Capital formation, run with your own specialised team of AI agents.</div>
        <div style={{ display: "flex", fontSize: 28, color: c["pale-lime"].value }}>Fair value, both ways.</div>
      </div>
    ),
    size,
  );
}
