import { ImageResponse } from "next/og";
import alternatives from "../../constants/alternatives.json";
import * as landing from "../../constants/landing";
import { agentCard, CARD_FILES, mayaCard } from "../../lib/keycards";

export const config = { runtime: "edge" };

const HOME = "Open-source auth for your users and your AI agents";

/** Headline per page. Text never comes from the URL, so the image can't be spoofed. */
const HEADLINES: Record<string, string> = {
  "/": HOME,
  "/alternatives": "Compare auth providers, with sources",
  ...Object.fromEntries(Object.values(landing).map((c) => [c.path, c.h1])),
  ...Object.fromEntries(alternatives.map((a) => [`/alternatives/${a.slug}`, `Authorizer vs ${a.name}`])),
};

export default function handler(req: Request) {
  const path = new URL(req.url).searchParams.get("path") ?? "/";
  const headline = Object.hasOwn(HEADLINES, path) ? HEADLINES[path] : HOME;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          background: "#ffffff",
          color: "#06113d",
          padding: 72,
        }}
      >
        <svg width="430" height="482" viewBox="0 0 100 112" style={{ position: "absolute", right: -100, top: 210 }}>
          <path fillRule="evenodd" d={mayaCard} fill="#1240ff" />
          <path fillRule="evenodd" d={agentCard(CARD_FILES.filter((f) => f.given))} fill="#8fe0ff" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 40 }}>
          <svg width="68" height="68" viewBox="0 0 68 68">
            <circle cx="34" cy="34" r="34" fill="#1240ff" />
            <path d="M34 19 L47 46 L21 46 Z" fill="none" stroke="#fff" strokeWidth="3" />
          </svg>
          Authorizer
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.12, letterSpacing: -2, maxWidth: 760 }}>
          {headline}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#454b63" }}>
          Self-hosted. Apache-2.0. authorizer.dev
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
