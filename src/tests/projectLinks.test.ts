import { getSiteLinks } from "@/app/projectLinks";

describe("getSiteLinks", () => {
  test("a project with one version only has a live link", () => {
    expect(getSiteLinks({ previewUrl: "https://one.dev" })).toEqual({
      liveUrl: "https://one.dev",
      v1Url: undefined,
    });
  });

  test("with a current version, the older one is kept as v1", () => {
    expect(
      getSiteLinks({
        previewUrl: "https://old.dev",
        currentVersionUrl: "https://new.dev",
      }),
    ).toEqual({ liveUrl: "https://new.dev", v1Url: "https://old.dev" });
  });

  test("a project that is not online has no links", () => {
    expect(getSiteLinks({})).toEqual({ liveUrl: undefined, v1Url: undefined });
  });
});
