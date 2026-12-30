import ButtonLink from "@/app/components/ui/ButtonLink";
import Reveal from "@/app/components/reveal/Reveal";
import { fontSecondary } from "@/app/fonts";
import { Locale } from "@/app/i18n/i18n-config";
import { getTranslation } from "@/app/i18n/server";
import { ProjectData } from "@/app/Model";
import { getSiteLinks } from "@/app/projectLinks";
import { keepTogether } from "@/app/typography";

import ProjectPicture from "./ProjectPicture";
import styles from "./Project.module.css";

type Props = {
  data: ProjectData;
  lang: Locale;
};

const Project: React.FC<Props> = async ({ data, lang }) => {
  const translation = (await getTranslation(lang, "common")).t;
  const { liveUrl, v1Url } = getSiteLinks(data);

  return (
    <article className="gap-x grid w-full py-10 sideways:grid-cols-[1.15fr_1fr] sideways:py-0 lg:grid-cols-2">
      <Reveal className="pointer-events-none @container sideways:self-end lg:self-end">
        <h4 className="mb-1 text-sm font-medium uppercase tracking-wide opacity-30">
          {data.mainTag}
        </h4>
        <h2
          className={`${fontSecondary.className} ${styles.title} mb-4 font-black leading-tight sideways:mb-2`}
        >
          {keepTogether(data.title)}
        </h2>
        <div className="mb-3 flex flex-wrap gap-2 sideways:mb-3 sideways:gap-1.5 md:mb-8">
          {data.tags.map((tag) => (
            <div
              key={tag}
              className="whitespace-nowrap bg-[--background-accent] px-2.5 py-1 text-xs font-bold tracking-wide sideways:px-2 sideways:py-0.5"
            >
              {tag}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal
        className="pointer-events-none sideways:self-start lg:self-start"
        delay={0.1}
      >
        <p className=" text-[0.95rem] leading-relaxed [text-wrap:balance] sideways:text-sm sideways:leading-normal sideways:tracking-normal  md:max-w-prose md:text-base md:tracking-wide ">
          {keepTogether(data.summary ?? data.introduction)}
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-4 sideways:mt-4 sideways:gap-2.5 md:mt-8 ">
          <ButtonLink
            href={`/${lang}/work/${data.slug}`}
            className="min-w-[7.5rem] !px-4 sideways:min-w-0 lg:min-w-[9rem]"
          >
            {translation("btn.about")}
          </ButtonLink>
          {liveUrl && (
            <ButtonLink
              href={liveUrl}
              umamiEvent={`live-site-${data.slug}`}
              kind="secondary"
              className={
                v1Url
                  ? "!px-4"
                  : "min-w-[7.5rem] !px-4 sideways:min-w-0 lg:min-w-[9rem]"
              }
            >
              {translation("btn.live")}
            </ButtonLink>
          )}
          {v1Url && (
            <ButtonLink
              href={v1Url}
              umamiEvent={`live-site-v1-${data.slug}`}
              kind="secondary"
              className="!px-4"
            >
              {translation("btn.v1")}
            </ButtonLink>
          )}
        </div>
      </Reveal>

      <Reveal
        className=" row-start-2 h-full w-full pb-11 sideways:col-start-2 sideways:row-start-1 sideways:row-end-3 sideways:place-self-center sideways:pb-0 lg:col-start-2 lg:row-start-1 lg:row-end-3  lg:place-self-center lg:pb-0 "
        containerClassName="flex h-full w-full items-center"
        delay={0.5}
      >
        <ProjectPicture data={data} lang={lang} />
      </Reveal>
    </article>
  );
};

export default Project;
