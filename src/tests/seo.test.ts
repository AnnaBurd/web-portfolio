/**
 * @jest-environment node
 */

import { locales } from "@/app/i18n/i18n-config";
import { clampDescription } from "@/app/seo";
import { getProjectsData } from "@/scripts/getProjectsData";

const pages = locales.flatMap((lang) =>
  getProjectsData(lang).map((project) => ({ lang, ...project })),
);

describe("project search snippets", () => {
  test.each(pages)("$lang/$slug description is not cut off", (page) => {
    const description = page.seoDescription ?? page.introduction;
    expect(clampDescription(description)).toBe(description);
  });

  // The layout adds " · Anna Burdanova" (17 characters) to every title
  test.each(pages)("$lang/$slug title fits a search result", (page) => {
    expect((page.seoTitle ?? page.title).length).toBeLessThanOrEqual(56);
  });

  test.each(locales)("%s titles are unique", (lang) => {
    const titles = getProjectsData(lang).map((p) => p.seoTitle ?? p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
