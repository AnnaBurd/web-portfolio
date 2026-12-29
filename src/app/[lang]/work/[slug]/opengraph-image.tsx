import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { Locale, locales } from "@/app/i18n/i18n-config";
import { siteUrl } from "@/app/seo";
import { getProjectData, getProjectsData } from "@/scripts/getProjectsData";
import { loadOgFonts } from "@/app/_og/fonts";
import { headingStroke, ogColors } from "@/app/_og/theme";

export const alt = "Project · Anna Burdanova portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pre-render one static PNG per locale × project at build time. Metadata image
// routes don't inherit params from the parent segment, so we enumerate the full
// lang × slug matrix here. Without this the route is server-rendered on demand
// for every crawl, which surfaces as intermittent 500s in Search Console.
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getProjectsData(lang).map((project) => ({ lang, slug: project.slug })),
  );
}

// Only the slugs listed above are valid — never render unknown ones on demand.
export const dynamicParams = false;

// The project's card from the home page, as a still. Without the file the title
// takes the whole panel.
const cardSize = { width: 602, height: 582 };
const loadCard = (slug: string) => {
  const file = path.join(
    process.cwd(),
    "src",
    "app",
    "_og",
    "cards",
    `${slug}.jpg`,
  );
  return fs.existsSync(file)
    ? `data:image/jpeg;base64,${fs.readFileSync(file, "base64")}`
    : undefined;
};

// Room for the title between the panel's left padding and the card
const titleWidth = 480;

// Short names get large type. A long word shrinks the title to stay in its
// column: a Playfair Black letter is about 0.6em wide.
const getFontSize = (title: string) => {
  const longestWord = Math.max(...title.split(/\s/).map((w) => w.length));
  return Math.min(
    title.length < 16 ? 88 : 64,
    Math.floor(titleWidth / (longestWord * 0.62)),
  );
};

export default async function Image({
  params: { lang, slug },
}: {
  params: { lang: Locale; slug: string };
}) {
  const { title, ogTitle } = getProjectData(slug, lang).frontmatterData;
  // "Name: what it is" breaks after the name
  const lines = ogTitle ?? title.split(/(?<=:) /);
  const fontSize = getFontSize(title);
  const card = loadCard(slug);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 24,
        background: "#fff",
        color: ogColors.text,
        fontFamily: "Roboto",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: 48,
          background: ogColors.panel,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            width: card ? titleWidth : 1000,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Playfair Display",
              fontWeight: 900,
              fontSize,
              lineHeight: 1.18,
              WebkitTextStroke: headingStroke(fontSize),
            }}
          >
            {lines.map((line) => (
              <div key={line} style={{ display: "block", textWrap: "balance" }}>
                {line}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", position: "relative", marginTop: 34 }}>
            <div
              style={{
                position: "absolute",
                top: "54%",
                bottom: "8%",
                left: 2,
                right: -5,
                background: ogColors.highlight,
              }}
            />
            <div
              style={{ position: "relative", fontSize: 38, fontWeight: 700 }}
            >
              {siteUrl.replace(/^https?:\/\//, "")}
            </div>
          </div>
        </div>
        {card && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card} alt="" {...cardSize} />
        )}
      </div>
    </div>,
    { ...size, fonts: loadOgFonts() },
  );
}
