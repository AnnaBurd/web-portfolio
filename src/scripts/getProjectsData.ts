import { ProjectFrontmatter } from "@/app/Model";
import { Locale } from "@/app/i18n/i18n-config";
import fs from "fs";
import matter from "gray-matter";
import path from "path";

const postsDir = path.join(process.cwd(), "src", "posts");

const readMarkdown = (folder: string, filename: string) =>
  matter(fs.readFileSync(path.join(postsDir, folder, filename), "utf8"));

// Fields in the localized file override the ones in common.md
const readProject = (folder: string, lang: Locale) => {
  const localized = readMarkdown(folder, `project.${lang}.md`);
  const common = readMarkdown(folder, "common.md");

  return {
    frontmatterData: {
      ...common.data,
      ...localized.data,
    } as ProjectFrontmatter,
    content: localized.content,
  };
};

export const getProjectsData = (lang: Locale) =>
  fs
    .readdirSync(postsDir)
    .map((folder) => ({
      slug: folder.toLowerCase(),
      ...readProject(folder, lang).frontmatterData,
    }))
    .sort((a, b) => a.order - b.order);

export const getProjectData = (slug: string, lang: Locale) =>
  readProject(slug, lang);
