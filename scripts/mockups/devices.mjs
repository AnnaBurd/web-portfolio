/**
 * Device frames drawn in HTML and CSS. Generic modern hardware, no logos and
 * no third-party templates, so there is nothing to license.
 *
 * Every device has a fixed size in px. Layouts place devices on a canvas, and
 * later items are drawn on top of earlier ones.
 */

/** Viewport each device captures, in CSS px. Matches its screen proportions. */
export const viewports = {
  monitor: { width: 1440, height: 810 },
  laptop: { width: 1280, height: 772 },
  tablet: { width: 820, height: 1126, isMobile: true, hasTouch: true },
  phone: { width: 390, height: 810, isMobile: true, hasTouch: true },
};

export const layouts = {
  // Websites
  all: {
    width: 1600,
    height: 845,
    devices: [
      { device: "monitor", x: 215, y: 8 },
      { device: "laptop", x: 768, y: 350 },
      { device: "tablet", x: 22, y: 322 },
      { device: "phone", x: 290, y: 447 },
    ],
  },
  "laptop-phone": {
    width: 896,
    height: 490,
    devices: [
      { device: "laptop", x: 20, y: 10 },
      { device: "phone", x: 690, y: 88 },
    ],
  },
  laptop: {
    width: 844,
    height: 463,
    devices: [{ device: "laptop", x: 20, y: 10 }],
  },
  // Mobile apps. `screen` picks a different picture for each phone.
  phones: {
    width: 660,
    height: 420,
    devices: [
      { device: "phone", screen: "phone1", x: 20, y: 22 },
      { device: "phone", screen: "phone3", x: 454, y: 22 },
      { device: "phone", screen: "phone2", x: 237, y: 10 },
    ],
  },
};

const FRAME = "#0b0b0c";

const statusIcons = (height, color) => `
  <svg width="${height * 2.6}" height="${height}" viewBox="0 0 52 20" fill="${color}">
    <rect x="0" y="12" width="4" height="7" rx="1"/><rect x="6" y="8" width="4" height="11" rx="1"/>
    <rect x="12" y="4" width="4" height="15" rx="1"/><rect x="18" y="0" width="4" height="19" rx="1"/>
    <rect x="28" y="4" width="20" height="12" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/>
    <rect x="30.5" y="6.5" width="13" height="7" rx="2"/><rect x="49.5" y="8" width="2" height="4" rx="1"/>
  </svg>`;

/**
 * Each device gets `src` (the screenshot as a data URI), `tint` (the color at
 * the top of the screenshot, continued behind the status bar) and `ink` (a
 * status bar color readable on that tint).
 */
const devices = {
  monitor: ({ src }) => `
    <div style="left:345px;top:522px;width:210px;height:176px;background:linear-gradient(180deg,#8f9196 0,#c3c5c9 14%,#d9dadd 60%,#c6c8cc 100%)"></div>
    <div style="left:330px;top:696px;width:240px;height:13px;border-radius:3px 3px 6px 6px;background:linear-gradient(180deg,#f0f1f3,#a9abb0)"></div>
    <div style="width:900px;height:522px;border-radius:16px;background:${FRAME};border:2px solid #b9bbc0;box-shadow:0 1px 0 #8d8f94">
      <div class="screen" style="left:11px;top:11px;width:874px;height:492px;border-radius:3px"><img src="${src}"></div>
    </div>`,

  laptop: ({ src }) => `
    <div style="left:70px;width:664px;height:425px;border-radius:20px 20px 4px 4px;background:${FRAME};border:2px solid #a4a6ab;border-bottom:0">
      <div class="screen" style="left:10px;top:10px;width:640px;height:400px;border-radius:10px 10px 0 0;background:#f4f4f6">
        <img src="${src}" style="top:14px">
        <div style="left:280px;width:80px;height:13px;background:${FRAME};border-radius:0 0 6px 6px"></div>
      </div>
    </div>
    <div style="top:424px;width:804px;height:19px;border-radius:2px 2px 16px 16px;background:linear-gradient(180deg,#eceded 0,#cfd1d4 45%,#8c8e93 100%)">
      <div style="left:342px;width:120px;height:8px;border-radius:0 0 8px 8px;background:#a6a8ad"></div>
    </div>`,

  tablet: ({ src, tint, ink }) => `
    <div style="width:352px;height:484px;border-radius:26px;background:${FRAME};border:2px solid #b4b6bb">
      <div class="screen" style="left:14px;top:14px;width:320px;height:452px;border-radius:13px;background:${tint}">
        <img src="${src}" style="top:13px">
        <div class="time" style="left:12px;top:2px;font-size:7px;color:${ink}">9:41</div>
        <div style="right:10px;top:1px">${statusIcons(6, ink)}</div>
      </div>
    </div>`,

  phone: ({ src, tint, ink }) => `
    <div class="button" style="left:-2.5px;top:93px;height:26px"></div>
    <div class="button" style="left:-2.5px;top:127px;height:26px"></div>
    <div class="button" style="left:185.5px;top:109px;height:42px"></div>
    <div style="width:186px;height:390px;border-radius:33px;background:${FRAME};border:2.5px solid #8f9197;box-shadow:0 0 0 .6px #55575c">
      <div class="screen" style="left:5px;top:5px;width:171px;height:375px;border-radius:26px;background:${tint}">
        <img src="${src}" style="top:21px">
        <div class="time" style="left:20px;top:6px;font-size:10px;color:${ink}">9:41</div>
        <div style="left:58px;top:6px;width:55px;height:14px;border-radius:8px;background:${FRAME}"></div>
        <div style="right:13px;top:6px">${statusIcons(8.5, ink)}</div>
      </div>
    </div>`,
};

/** The whole mockup as an HTML page with a transparent background. */
export const renderMockup = (layout, screens) => `
  <style>
    * { box-sizing: border-box; margin: 0 }
    body { width: ${layout.width}px; height: ${layout.height}px; position: relative; background: transparent; font-family: "Segoe UI", system-ui, sans-serif }
    div { position: absolute; left: 0; top: 0 }
    div[style*="right:"] { left: auto }
    .screen { overflow: hidden }
    .screen img { position: absolute; left: 0; top: 0; width: 100%; display: block }
    .time { font-weight: 600 }
    .button { width: 3px; background: #8f9197; border-radius: 2px }
  </style>
  ${layout.devices
    .map(
      ({ device, screen = device, x, y }) =>
        `<div style="left:${x}px;top:${y}px">${devices[device](screens[screen])}</div>`,
    )
    .join("")}`;
