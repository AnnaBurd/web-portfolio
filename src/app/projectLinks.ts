import { ProjectFrontmatter } from "./Model";

/**
 * The live site of a project, and its first version if that is still online.
 * With a current version set, previewUrl is the older one, e.g. VietLand v1.
 */
export const getSiteLinks = ({
  currentVersionUrl,
  previewUrl,
}: Pick<ProjectFrontmatter, "currentVersionUrl" | "previewUrl">) => ({
  liveUrl: currentVersionUrl ?? previewUrl,
  v1Url: currentVersionUrl ? previewUrl : undefined,
});
