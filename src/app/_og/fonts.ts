import fs from "fs";
import path from "path";

// Body text (Roboto) and headings (Playfair Display Black), as on the site.
// Both cover Latin + Cyrillic + Vietnamese and are loaded for every locale.
// Roboto is split by script: satori falls back across the files for whatever
// glyphs a string needs. Playfair has all three scripts in one file.
// Files are pinned into the bundle via `outputFileTracingIncludes`.
const FILES: { file: string; weight: 400 | 700 | 900; name?: string }[] = [
  { file: "Roboto-Regular.ttf", weight: 400 },
  { file: "Roboto-Bold.ttf", weight: 700 },
  { file: "Roboto-cyrillic-400.ttf", weight: 400 },
  { file: "Roboto-cyrillic-700.ttf", weight: 700 },
  { file: "Roboto-vietnamese-400.ttf", weight: 400 },
  { file: "Roboto-vietnamese-700.ttf", weight: 700 },
  {
    file: "PlayfairDisplay-Black.ttf",
    weight: 900,
    name: "Playfair Display",
  },
];

export function loadOgFonts() {
  return FILES.map((f) => ({
    name: f.name ?? "Roboto",
    data: fs.readFileSync(
      path.join(process.cwd(), "src", "app", "_og", f.file),
    ),
    weight: f.weight,
    style: "normal" as const,
  }));
}
