import { ImageResponse } from "next/og"

export const alt =
  "Alex Mettenheimer: former Lumen account executive, now building AI workflow tools. Open to implementation and deployment roles."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Theme tokens from globals.css, written out because ImageResponse can't read CSS variables.
const background = "#F8F8F5"
const foreground = "#202020"
const muted = "#5F5F5F"
const primary = "#34557A"
const border = "#E2E2DC"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background,
          color: foreground,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -1.5 }}>Alex Mettenheimer</div>
          <div style={{ fontSize: 36, color: primary, marginTop: 16 }}>AI implementation and deployment</div>
          <div style={{ fontSize: 30, color: muted, marginTop: 40, lineHeight: 1.4, maxWidth: 980 }}>
            Former Lumen account executive: 108% of quota, top 2 of 10 reps. Now building AI workflow tools.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${border}`,
            paddingTop: 28,
            fontSize: 26,
            color: muted,
          }}
        >
          <span>alexmettenheimer.com</span>
          <span style={{ color: primary }}>Philadelphia · open to relocation</span>
        </div>
      </div>
    ),
    size,
  )
}
