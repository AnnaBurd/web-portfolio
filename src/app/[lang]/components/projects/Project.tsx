import Image, { getImageProps } from "next/image";
import Link from "next/link";

import ButtonLink from "@/app/components/ui/ButtonLink";
import { fontSecondary } from "@/app/fonts";

import Dots from "./Dots";
import LiveCard from "./LiveCard";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

import styles from "./Project.module.css";
import { ProjectData } from "../../../Model";
import { Locale } from "@/app/i18n/i18n-config";
import { getTranslation } from "@/app/i18n/server";
import Reveal from "@/app/components/ui/Reveal";
import { keepTogether } from "@/app/typography";

type Props = {
  data: ProjectData;
  lang: Locale;
};

const Project: React.FC<Props> = async ({ data, lang }) => {
  const translation = (await getTranslation(lang, "common")).t;
  const mockupAlt = translation("mockupAlt", {
    title: data.title,
    interpolation: { escapeValue: false },
  });
  const mockupSizes =
    "(min-width: 1536px) 600px, (min-width: 1024px) 50vw, 100vw";
  const mobileMockup =
    !data.card && data.mobileMockupAsset
      ? getImageProps({
          src: data.mobileMockupAsset,
          alt: mockupAlt,
          sizes: mockupSizes,
          quality: 90,
          fill: true,
        }).props
      : undefined;

  return (
    <article className="gap-x grid w-full py-10 lg:grid-cols-2">
      <Reveal className="pointer-events-none @container lg:self-end">
        <h4 className="mb-1 text-sm font-medium uppercase tracking-wide opacity-30">
          {data.mainTag}
        </h4>
        <h2
          className={`${fontSecondary.className} ${styles.title} mb-4 font-black leading-tight`}
        >
          {keepTogether(data.title)}
        </h2>
        <div className="mb-3 flex flex-wrap gap-2 md:mb-8">
          {data.tags.map((tag) => (
            <div
              key={tag}
              className="whitespace-nowrap bg-[--background-accent] px-2.5 py-1 text-xs font-bold tracking-wide"
            >
              {tag}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal
        className="pointer-events-none lg:self-start"
        options={{ animationRootMargin: "0px" }}
      >
        <p className=" text-[0.95rem] leading-relaxed [text-wrap:balance]  md:max-w-prose md:text-base md:tracking-wide ">
          {keepTogether(data.summary ?? data.introduction)}
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-4 md:mt-8 ">
          <ButtonLink
            href={`/${lang}/work/${data.slug}`}
            className="min-w-[7.5rem] !px-4 lg:min-w-[9rem]"
          >
            {translation("btn.about")}
          </ButtonLink>
          {data.previewUrl && (
            <ButtonLink
              href={data.previewUrl}
              umamiEvent={`live-site-${data.slug}`}
              kind="secondary"
              className={
                data.currentVersionUrl
                  ? "!px-4"
                  : "min-w-[7.5rem] !px-4 lg:min-w-[9rem]"
              }
            >
              {data.currentVersionUrl
                ? translation("btn.v1")
                : translation("btn.live")}
            </ButtonLink>
          )}
          {data.currentVersionUrl && (
            <ButtonLink
              href={data.currentVersionUrl}
              umamiEvent={`live-site-${data.slug}`}
              kind="secondary"
              className="!px-4"
            >
              {translation("btn.current")}
            </ButtonLink>
          )}
        </div>
      </Reveal>

      <Reveal
        className=" row-start-2 h-full w-full pb-11 lg:col-start-2 lg:row-start-1 lg:row-end-3  lg:place-self-center lg:pb-0 "
        options={{ verticalCenter: true, animationDelay: 0.15 }}
      >
        <Link
          href={`/${lang}/work/${data.slug}`}
          scroll={true}
          className={`${styles.preview} relative block aspect-[5/4] w-full`}
        >
          <span
            className={styles.stage}
            data-layout={data.card?.layout ?? "static"}
          >
            {data.card ? (
              <LiveCard
                card={data.card}
                mockupAsset={data.mockupAsset}
                alt={mockupAlt}
                sizes={mockupSizes}
              />
            ) : (
              <picture>
                {mobileMockup && (
                  <source
                    media="(max-width: 767px)"
                    srcSet={mobileMockup.srcSet}
                    sizes={mobileMockup.sizes}
                  />
                )}
                <Image
                  src={data.mockupAsset}
                  alt={mockupAlt}
                  sizes={mockupSizes}
                  style={
                    data.mockupFit === "contain"
                      ? { objectFit: "contain", objectPosition: "center" }
                      : { objectFit: "cover", objectPosition: "center 38%" }
                  }
                  quality={90}
                  fill
                />
              </picture>
            )}
          </span>
          <div className="absolute bottom-[-1.5rem] left-[-1.5rem] h-[45%]   min-h-[10rem] text-[rgb(var(--text-rgb))] opacity-30  md:bottom-[-1.8rem] md:left-[-1.9rem]">
            <Dots />
          </div>
          <div
            className={`${styles.arrow} absolute bottom-0 right-0 flex  items-center gap-1.5 opacity-30 `}
          >
            <span className="text-xs font-medium tracking-wide md:text-sm ">
              {translation("btn.project")}
            </span>
            <span className={styles["arrow-icon"]}>
              <ArrowRight size={20} weight="regular" />
            </span>
          </div>
        </Link>
      </Reveal>
    </article>
  );
};

export default Project;
