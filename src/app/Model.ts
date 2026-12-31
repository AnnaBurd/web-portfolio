export type ProjectFrontmatter = {
  title: string;
  introduction: string;
  // Short text for the home page card. Falls back to introduction.
  summary?: string;
  // <title> and meta description for search results, when the visible title is
  // just a name or the introduction is over 160 characters.
  seoTitle?: string;
  seoDescription?: string;
  // Title lines for the link preview image, when the automatic line breaks
  // split a word (Vietnamese compounds)
  ogTitle?: string[];
  previewUrl?: string;
  // "landing" when previewUrl is the product's landing page, not the app itself
  previewKind?: "site" | "landing";
  // Store page of a mobile app, or "soon" while it is not published yet
  playStoreUrl?: string;
  currentVersionUrl?: string;
  repositoryUrl?: string;
  mockupAsset: string;
  mobileMockupAsset?: string;
  mockupFit?: "cover" | "contain"; // contain: transparent art that must fit whole at every width
  previewAsset?: string;
  previewPoster?: string;
  // Live home-page card. Without it the card shows mockupAsset as a still.
  card?: LiveCardConfig;
  editedAt: string;
  mainTag: string;
  tags: string[];
  order: number;
};

export type DemoFiles = {
  // Short muted video, and the image shown until it plays
  loop: string;
  poster: string;
};

// A still screen at the back, the demo at the front
export type ScreensCard = DemoFiles & {
  layout: "translator" | "worksheet" | "property" | "lab" | "logs";
  detail: string;
};

// Three phones fanned out like a hand of cards, the demo in the front one
export type HandCard = DemoFiles & {
  layout: "hand";
  left: string;
  right: string;
  // Character standing in front of the phones
  buddy: string;
};

export type LiveCardConfig = ScreensCard | HandCard;

export type ProjectData = { slug: string } & ProjectFrontmatter;
