/**
 * Builds device mockups: screenshots a site at each device size, puts the
 * screenshots into the frames from devices.mjs and saves a transparent WebP.
 *
 *   npm run mockups -- vietland-v2     one or more mockups by name
 *   npm run mockups -- --all           every mockup in mockups.config.mjs
 *   npm run mockups                    list the names
 */
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

import { layouts, renderMockup, viewports } from "./devices.mjs";
import mockups from "./mockups.config.mjs";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const findChrome = () => {
  const found = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find((file) => file && existsSync(file));
  if (!found) throw new Error("Chrome not found, set CHROME_PATH");
  return found;
};

/** Screenshots the page as the given device sees it. */
const capture = async (browser, config, screen, device) => {
  const viewport = viewports[device];
  const cropRight = config.cropRight?.[device] ?? 0;
  const page = await browser.newPage();

  try {
    await page.setViewport({
      ...viewport,
      width: viewport.width + cropRight,
      deviceScaleFactor: 2,
    });
    await page.evaluateOnNewDocument(
      (entries) => {
        for (const [key, value] of entries) localStorage.setItem(key, value);
      },
      Object.entries(config.storage ?? {}),
    );
    const url = new URL(config.paths?.[screen] ?? "", config.url).href;
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60_000 });
    await page.addStyleTag({
      content: `* { scrollbar-width: none !important }
        ::-webkit-scrollbar { display: none !important }
        ${(config.hide ?? []).map((s) => `${s} { visibility: hidden !important }`).join("\n")}`,
    });

    for (const [pattern, replacement] of config.replaceText ?? []) {
      const count = await page.evaluate(
        (source, flags, text) => {
          const nodes = document.createTreeWalker(document.body, 4);
          let replaced = 0;
          while (nodes.nextNode()) {
            const node = nodes.currentNode;
            const next = node.data.replace(new RegExp(source, flags), text);
            if (next !== node.data) {
              node.data = next;
              replaced++;
            }
          }
          return replaced;
        },
        pattern.source,
        pattern.flags,
        replacement,
      );
      // Better no mockup than one that shows what was meant to be hidden
      if (!count) throw new Error(`${pattern} matched nothing on ${url}`);
    }

    await wait(config.settle ?? 3500); // entrance animations
    return Buffer.from(
      await page.screenshot({
        clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
      }),
    );
  } finally {
    await page.close();
  }
};

/** Screenshot as a data URI, plus matching status bar colors. */
const toScreen = async (image) => {
  const [r, g, b] = await sharp(image)
    .extract({ left: 4, top: 2, width: 1, height: 1 })
    .removeAlpha()
    .raw()
    .toBuffer();
  const isDark = 0.299 * r + 0.587 * g + 0.114 * b < 128;
  const png = await sharp(image).png().toBuffer();
  return {
    src: `data:image/png;base64,${png.toString("base64")}`,
    tint: `rgb(${r},${g},${b})`,
    ink: isDark ? "#fff" : "#111",
  };
};

const build = async (browser, name) => {
  const config = mockups[name];
  const layout = layouts[config.layout ?? "all"];
  if (!layout) throw new Error(`Unknown layout "${config.layout}"`);

  const screens = {};
  for (const { device, screen = device } of layout.devices) {
    const file = config.images?.[screen];
    if (!file && !config.url) throw new Error(`No image or url for ${screen}`);
    screens[screen] = await toScreen(
      file
        ? await readFile(path.resolve(root, file))
        : await capture(browser, config, screen, device),
    );
  }

  const page = await browser.newPage();
  await page.setViewport({
    width: layout.width,
    height: layout.height,
    deviceScaleFactor: 2400 / layout.width, // same output width for every layout
  });
  await page.setContent(renderMockup(layout, screens), { waitUntil: "load" });
  const png = await page.screenshot({ omitBackground: true });
  await page.close();

  const out = path.resolve(root, config.out);
  await mkdir(path.dirname(out), { recursive: true });
  const { width, height, size } = await sharp(png)
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(out);
  console.log(
    `${name}: ${config.out} ${width}x${height}, ${Math.round(size / 1024)} KB`,
  );
};

const args = process.argv.slice(2);
const names = args.includes("--all") ? Object.keys(mockups) : args;
const unknown = names.filter((name) => !mockups[name]);

if (!names.length || unknown.length) {
  if (unknown.length) console.error(`Unknown mockup: ${unknown.join(", ")}`);
  console.log(`Mockups: ${Object.keys(mockups).join(", ")}\nOr --all`);
  process.exit(unknown.length ? 1 : 0);
}

const browser = await puppeteer.launch({ executablePath: findChrome() });
try {
  for (const name of names) await build(browser, name);
} finally {
  await browser.close();
}
