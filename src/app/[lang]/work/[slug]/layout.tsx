import { getProjectsData, getProjectData } from "@/scripts/getProjectsData";
import { Locale } from "../../../i18n/i18n-config";
import {
  siteUrl,
  siteMeta,
  defaultOgImage,
  buildAlternates,
  clampDescription,
} from "@/app/seo";
import type { Metadata } from "next";

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams({
  params: { lang },
}: {
  params: { lang: string };
}) {
  const projects = getProjectsData(lang as Locale);

  // return [{ slug: "project-0" }, { slug: "project-1" }];
  return projects.map((project) => ({ slug: project.slug }));
}

// Dynamic segments with `params` [lang] not supported in `generateStaticParams` will not be dynamically generated at runtime
export const dynamicParams = false;

// Metadata for the page — derived dynamically from each project's frontmatter
// so it stays correct per-locale and per-project without hardcoded branches.
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = langParam as Locale;
  const { frontmatterData } = getProjectData(slug, lang);
  const meta = siteMeta[lang] ?? siteMeta.en;

  const title = frontmatterData.title;
  const description =
    frontmatterData.seoDescription ??
    clampDescription(frontmatterData.introduction);
  const path = `/work/${slug}`;

  return {
    // Social cards keep the visible title, search results get the longer one
    title: frontmatterData.seoTitle ?? title,
    description,
    alternates: buildAlternates(lang, path),
    openGraph: {
      type: "article",
      siteName: meta.siteName,
      title,
      description,
      url: `${siteUrl}/${lang}${path}`,
      locale: meta.locale,
      modifiedTime: frontmatterData.editedAt,
      authors: [meta.authorName],
      tags: frontmatterData.tags,
      // og:image is supplied by the colocated opengraph-image.tsx route.
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      // twitter:image is supplied by the colocated twitter-image.tsx route.
    },
  };
}

type Props = {
  // Next types layout params as strings; dynamicParams = false limits them to
  // the values from generateStaticParams, so the casts below are safe.
  params: Promise<{
    lang: string;
    slug: string;
  }>;
  children: React.ReactNode;
};

export default async function Layout({ children, params }: Props) {
  const { lang: langParam, slug } = await params;
  const lang = langParam as Locale;
  const { frontmatterData } = getProjectData(slug, lang);
  const meta = siteMeta[lang] ?? siteMeta.en;
  const path = `/work/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: frontmatterData.title,
    description: frontmatterData.introduction,
    url: `${siteUrl}/${lang}${path}`,
    inLanguage: lang,
    dateModified: frontmatterData.editedAt,
    keywords: frontmatterData.tags?.join(", "),
    image: `${siteUrl}${frontmatterData.mockupAsset || defaultOgImage}`,
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: meta.authorName,
      url: siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
