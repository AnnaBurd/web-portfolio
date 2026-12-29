import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { Locale, locales } from "../i18n/i18n-config";
import { loadOgFonts } from "../_og/fonts";

export const alt = "Anna Burdanova · full-stack engineer portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pre-render one static PNG per locale at build time so the route is never
// server-rendered on demand (which surfaces as 500s in Search Console).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

// Colors from globals.css (satori can't read CSS variables)
const text = "#231f20";
const panel = "#e3f2fb";
const highlight = "#ffea82";

type Line = { words: string[]; highlighted?: boolean };

// The home page h1, split by hand to leave room for the phone. The font size
// is the largest one that keeps the longest line clear of it.
const heading: Record<Locale, { fontSize: number; lines: Line[] }> = {
  en: {
    fontSize: 108,
    lines: [
      { words: ["Hi, I'm Anna,"] },
      { words: ["Full-stack"], highlighted: true },
      { words: ["Engineer"], highlighted: true },
    ],
  },
  ru: {
    fontSize: 86,
    lines: [
      { words: ["Привет, я Анна,"] },
      { words: ["fullstack-"], highlighted: true },
      { words: ["разработчик"], highlighted: true },
    ],
  },
  vi: {
    fontSize: 88,
    lines: [
      { words: ["Xin chào,"] },
      { words: ["tôi là Anna,"] },
      { words: ["kỹ sư", "full-stack"], highlighted: true },
    ],
  },
};

// Vở ô ly on a phone, cut from public/images/work/vo-o-ly/word-phones.webp
const phoneSize = { width: 290, height: 538 };
const loadPhone = () =>
  `data:image/png;base64,${fs.readFileSync(
    path.join(process.cwd(), "src", "app", "_og", "home-phone.png"),
    "base64",
  )}`;

export default async function Image({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { fontSize, lines } = heading[lang] ?? heading.en;
  const fonts = loadOgFonts();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 24,
        background: "#fff",
        color: text,
        fontFamily: "Roboto",
      }}
    >
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 52,
          overflow: "hidden",
          background: panel,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Playfair Display",
            fontWeight: 900,
            fontSize,
            lineHeight: 1.14,
            letterSpacing: "0.005em",
            whiteSpace: "nowrap",
          }}
        >
          {lines.map(({ words, highlighted }) => (
            <div
              key={words[0]}
              style={{ display: "flex", gap: fontSize * 0.24 }}
            >
              {words.map((word) => (
                <div
                  key={word}
                  style={{ display: "flex", position: "relative" }}
                >
                  {highlighted && (
                    <div
                      style={{
                        position: "absolute",
                        top: "56%",
                        bottom: "8%",
                        left: fontSize * 0.05,
                        right: fontSize * -0.09,
                        background: highlight,
                      }}
                    />
                  )}
                  <div
                    style={{
                      position: "relative",
                      // Thickens Playfair's hairlines, which fade away when
                      // the image is shown about 360px wide (LinkedIn)
                      WebkitTextStroke: `${fontSize * 0.018}px ${text}`,
                    }}
                  >
                    {word}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 30, fontSize: 46, fontWeight: 700 }}>
          TypeScript, React, Node.js
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={loadPhone()}
          alt=""
          {...phoneSize}
          style={{ position: "absolute", right: 52, bottom: 0 }}
        />
      </div>
    </div>,
    { ...size, fonts },
  );
}
