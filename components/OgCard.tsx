import { ImageResponse } from "next/og";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const font = readFile(join(process.cwd(), "public/fonts/PaperMono-Social.woff"));
const portrait = readFile(join(process.cwd(), "assets/social-portrait.jpg"));
const muted = "#b1b1bc";
const border = "#34343f";
const green = "#5acf9e";

interface CardDetails {
  activity?: { data: { date: string; value: number }[]; archived: boolean };
  repo?: { language: string | null; defaultBranch: string; stars: number; forks: number; topics: string[]; source: string };
}

function clip(text: string, limit: number) {
  const chars = Array.from(text.trim());
  return chars.length <= limit ? chars.join("") : chars.slice(0, limit - 1).join("") + "…";
}

export async function renderCard(path: string, title: string, subtitle: string, section: string, { activity, repo }: CardDetails = {}) {
  const seed = createHash("sha256").update(path).digest("hex").slice(0, 10);
  const days = activity?.data ?? [];
  const offset = days.length ? new Date(days[0].date).getUTCDay() : 0;
  const slots = [...Array<number>(offset).fill(0), ...days.map(day => day.value)];
  const weeks = Array.from({ length: Math.ceil(slots.length / 7) }, (_, i) => slots.slice(i * 7, i * 7 + 7));
  const total = days.reduce((sum, day) => sum + day.value, 0);
  const photo = activity ? "data:image/jpeg;base64," + (await portrait).toString("base64") : null;
  const fontBytes = await font;
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "42px 52px", background: "#040406",
      color: "#f6f6fa", fontFamily: "Paper Mono",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: muted }}>
        <div>bitzzdev</div><div style={{ display: "flex", color: green }}>/{section.toUpperCase()}</div>
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {/* ImageResponse renders an embedded JPEG through Satori. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo && <img src={photo} alt="Dev Borah" width={158} height={158} style={{ objectFit: "cover", border: "1px solid " + border }} />}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
          <div style={{ display: "flex", fontSize: title.length > 30 ? 40 : 62, lineHeight: 1.1, wordBreak: "break-word", lineClamp: 2 }}>
            {clip(title, 76)}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: muted, lineHeight: 1.3, lineClamp: repo ? 3 : 2 }}>
            {clip(subtitle, repo ? 200 : 125)}
          </div>
        </div>
      </div>
      {activity && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 18, border: "1px solid " + border }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17 }}>
            <div>{total.toLocaleString("en-US") + " contributions · " + (activity.archived ? "Snapshot" : "Past year")}</div>
            <div style={{ display: "flex", color: muted }}>{days[0]?.date + " — " + days.at(-1)?.date}</div>
          </div>
          <div style={{ display: "flex", gap: 5 }}>
            {weeks.map((week, index) => (
              <div key={index} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {week.map((value, day) => <div key={day} style={{
                  width: 12, height: 12, background: value === 0 ? "#23232a" : value < 3 ? "#1e5e49" : value < 7 ? "#348766" : green,
                  opacity: index === 0 && day < offset ? 0 : 1,
                }} />)}
              </div>
            ))}
          </div>
        </div>
      )}
      {repo && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 22, border: "1px solid " + border }}>
          <div style={{ display: "flex", gap: 26, fontSize: 21 }}>
            {repo.language && <div style={{ display: "flex", color: green }}>{repo.language}</div>}
            <div>{repo.stars + " stars"}</div><div>{repo.forks + " forks"}</div>
            <div>{\`Branch ${clip(repo.defaultBranch, 26)}\`}</div>
            <div style={{ display: "flex", color: muted }}>{repo.source === "github" ? "GitHub" : "GitLab"}</div>
          </div>
          {repo.topics.length > 0 && <div style={{ display: "flex", fontSize: 17, color: muted }}>{clip(repo.topics.slice(0, 6).join(" / "), 92)}</div>}
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid " + border, paddingTop: 16, fontSize: 18, color: muted }}>
        <div>{clip("bitz.is-a.dev" + path, 69)}</div><div>{seed}</div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Paper Mono", data: fontBytes, weight: 400 }],
      headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } },
  );
}
