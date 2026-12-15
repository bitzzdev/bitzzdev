import { ImageResponse } from "next/og";
import { createHash } from "node:crypto";

function clip(text: string, limit: number) {
  const chars = Array.from(text.trim());
  return chars.length <= limit ? text : chars.slice(0, limit - 1).join("") + "…";
}

// The URL seeds a repeatable skyline, even for two posts with the same title.
export function renderCard(path: string, title: string, subtitle: string, section: string) {
  const seed = createHash("sha256").update(path).digest();
  const accent = ["#63e6ac", "#ffb365", "#a8a2ff", "#74d7ff", "#ff879b"][seed[0] % 5];
  const muted = "#b4b4bf";
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "55px 64px", background: "#101014",
      color: "#f7f7fa", fontFamily: "sans-serif",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
        <div style={{ display: "flex", alignItems: "center", fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, background: accent, marginRight: 16 }} />
          bitzzdev
        </div>
        <div style={{ color: accent, letterSpacing: 4, textTransform: "uppercase", fontSize: 21 }}>{section}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 720 }}>
          <div style={{ fontWeight: 700, fontSize: title.length > 28 ? 50 : title.length > 14 ? 68 : 86,
            letterSpacing: -2, lineHeight: 1.06, wordBreak: "break-word", lineClamp: 3 }}>
            {clip(title, 69)}
          </div>
          <div style={{ color: muted, fontSize: 28, lineHeight: 1.3, marginTop: 24, lineClamp: 2 }}>
            {clip(subtitle, 80)}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {Array.from(seed.slice(1, 23), (byte, i) => (
            <div key={i} style={{ width: 8, height: 18 + byte, background: accent, opacity: 0.36 + byte / 400 }} />
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #42424b", paddingTop: 28, fontSize: 23 }}>
        <div>Dev Borah</div>
        <div style={{ color: muted }}>{clip("bitz.is-a.dev" + path, 58)}</div>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } },
  );
}
