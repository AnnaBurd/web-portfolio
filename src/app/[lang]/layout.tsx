import "../globals.css";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { fontPrimary } from "../fonts";

import { Locale, locales } from "../i18n/i18n-config";
import ContactsBar from "../components/contacts/ContactsBar";
import SplashScreen from "../components/splash-screen/SplashScreen";
import { ContextProvider } from "../context/context-provider";
import { siteUrl, siteMeta, buildAlternates, umami } from "../seo";
import { github, linkedin } from "../components/contacts/Contacts";
import Script from "next/script";
import type { Metadata } from "next";

// Return a list of `params` to populate the [lang] dynamic segment
export async function generateStaticParams() {
  // returns array of possible lang values [{ lang: "en" }, { lang: "ru" }, { lang: "vi" }];
  return locales.map((locale) => ({ lang: locale }));
}

// Dynamic segments with `params` [lang] not supported in `generateStaticParams` will not be dynamically generated at runtime
export const dynamicParams = false;

// Localized home-page copy.
const homeCopy: Record<
  Locale,
  { title: string; titleLabel: string; description: string }
> = {
  en: {
    title: "Anna Burdanova · Full-stack Engineer (TypeScript, React, Node.js)",
    titleLabel: "Home",
    description:
      "Anna Burdanova is a full-stack engineer (TypeScript, React, Node.js) and the main developer of Custom Product Builder, a product configurator app for Shopify.",
  },
  ru: {
    title: "Анна Бурданова · fullstack-разработчик (TypeScript, React, Node.js)",
    titleLabel: "Главная",
    description:
      "Анна Бурданова, fullstack-разработчик на TypeScript, React и Node.js, ведёт основную разработку Custom Product Builder, конструктора товаров для Shopify.",
  },
  vi: {
    title: "Anna Burdanova · Kỹ sư Full-stack (TypeScript, React, Node.js)",
    titleLabel: "Trang chủ",
    description:
      "Anna Burdanova là kỹ sư full-stack (TypeScript, React, Node.js), lập trình viên chính của Custom Product Builder, ứng dụng tùy chỉnh sản phẩm cho Shopify.",
  },
};

// Metadata for the page
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const copy = homeCopy[lang] ?? homeCopy.en;
  const meta = siteMeta[lang] ?? siteMeta.en;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: copy.title,
      template: `%s · ${meta.authorName}`,
    },
    description: copy.description,
    applicationName: meta.siteName,
    authors: [{ name: meta.authorName, url: siteUrl }],
    creator: meta.authorName,
    alternates: buildAlternates(lang, ""),
    openGraph: {
      type: "website",
      siteName: meta.siteName,
      title: copy.title,
      description: copy.description,
      url: `${siteUrl}/${lang}`,
      locale: meta.locale,
      // og:image is supplied by the colocated opengraph-image.tsx route.
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      // twitter:image is supplied by the colocated twitter-image.tsx route.
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

type Props = {
  // Next types layout params as strings; dynamicParams = false limits them to
  // the values from generateStaticParams, so the casts below are safe.
  params: Promise<{
    lang: string;
  }>;
  children: React.ReactNode;
};

export default async function Layout({ children, params }: Props) {
  const lang = (await params).lang as Locale;
  const meta = siteMeta[lang] ?? siteMeta.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: meta.authorName,
        // Same person in both scripts, plus the GitHub and domain handle
        alternateName: [
          "Anna Burdanova",
          "Анна Бурданова",
          "Anna Burd",
          "AnnaBurd",
        ].filter((name) => name !== meta.authorName),
        url: `${siteUrl}/${lang}`,
        jobTitle: "Full-stack Engineer",
        knowsAbout: [
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "Express",
          "PostgreSQL",
          "Playwright",
          "Jest",
        ],
        knowsLanguage: ["en", "ru", "vi"],
        sameAs: [github, linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: meta.siteName,
        inLanguage: lang,
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang={lang}>
      <body className={fontPrimary.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ContextProvider>
          <SplashScreen />
          <ContactsBar />
          <Header lang={lang} />
          {children}
          <Footer lang={lang} />
        </ContextProvider>
        <Script
          src={umami.src}
          data-website-id={umami.websiteId}
          data-domains={umami.domains}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
