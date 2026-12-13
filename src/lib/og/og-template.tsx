import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const [bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "assets/SpaceGrotesk-Bold.ttf")),
    readFile(join(process.cwd(), "assets/SpaceGrotesk-Medium.ttf")),
  ]);
  return [
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

function Mark() {
  return (
    <svg width="56" height="56" viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="g" x1="6" y1="36" x2="34" y2="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#55D6BE" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="#101626" stroke="rgba(148,163,184,0.3)" />
      <path d="M8.5 31 L20 13.5 L31.5 31" stroke="url(#g)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.6 24.2 H26.4" stroke="url(#g)" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
      <path d="M20 4.5 C20.6 7.6 21.4 8.4 24.5 9 C21.4 9.6 20.6 10.4 20 13.5 C19.4 10.4 18.6 9.6 15.5 9 C18.6 8.4 19.4 7.6 20 4.5 Z" fill="#F8FAFC" />
    </svg>
  );
}

export async function renderOg({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#080B14",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(167,139,250,0.35), transparent 45%), radial-gradient(circle at 100% 100%, rgba(85,214,190,0.22), transparent 40%), linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px",
          fontFamily: "Space Grotesk",
          color: "#F8FAFC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
            Aster<span style={{ color: "#94A3B8" }}>Crest</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 500, letterSpacing: 4, textTransform: "uppercase", color: "#55D6BE" }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: title.length > 40 ? 64 : 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 1000 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#94A3B8", maxWidth: 940, lineHeight: 1.35 }}>
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#94A3B8" }}>
          <div style={{ display: "flex" }}>Engineering the next. Building what matters.</div>
          <div style={{ display: "flex", color: "#F8FAFC" }}>{new URL(site.url).host}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
