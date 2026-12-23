import path from "path";
import sharp from "sharp";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { fontSecondary } from "@/app/fonts";

import Link from "@/app/components/ui/Link";
import { keepTogether } from "@/app/typography";
import Markdown from "./components/Markdown";
import StoreSoon from "./components/StoreSoon";

import { Locale } from "@/app/i18n/i18n-config";
import { getProjectData } from "@/scripts/getProjectsData";
import { getTranslation } from "@/app/i18n/server";
import Reveal from "@/app/components/ui/Reveal";

type Props = {
  params: Promise<{ slug: string; lang: Locale }>;
};

export default async function ProjectPage(props: Props) {
  const params = await props.params;
  const projectData = getProjectData(params.slug, params.lang);

  const translation = (await getTranslation(params.lang, "project")).t;

  const poster = projectData.frontmatterData.previewPoster;
  const posterSize = poster
    ? await sharp(path.join(process.cwd(), "public", poster)).metadata()
    : undefined;

  // With a current version set, previewUrl is the older one kept online,
  // e.g. VietLand v1, which is also the one shown in the video
  const { currentVersionUrl, previewUrl } = projectData.frontmatterData;
  const liveUrl = currentVersionUrl ?? previewUrl;
  const v1Url = currentVersionUrl ? previewUrl : undefined;
  const isLanding = projectData.frontmatterData.previewKind === "landing";
  const { playStoreUrl, title } = projectData.frontmatterData;

  return (
    <article className=" flex min-h-screen w-full overflow-x-hidden">
      <div className=" absolute inset-[--inset] z-0 bg-[--background-accent]"></div>

      <div className="wrapper z-10  ">
        <div className=" mb-[3vh] mt-[20vh] flex flex-col items-center text-center md:mb-20 ">
          <Reveal>
            <h4 className="mb-1 text-sm font-semibold uppercase tracking-widest opacity-30">
              {translation("title")}
            </h4>
          </Reveal>
          <Reveal options={{ animationDelay: 0.15 }}>
            <h1
              className={
                fontSecondary.className +
                ` mb-6 max-w-[18ch] font-black leading-tight [text-wrap:balance]`
              }
            >
              {keepTogether(projectData.frontmatterData.title)}
            </h1>
          </Reveal>
          <Reveal options={{ animationDelay: 0.3 }}>
            <p className=" my-auto max-w-prose text-base leading-7 opacity-80 [text-wrap:balance] md:text-lg md:leading-loose">
              {keepTogether(projectData.frontmatterData.introduction)}
            </p>
          </Reveal>

          <Reveal className="mt-6" options={{ animationDelay: 0.5 }}>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {projectData.frontmatterData.repositoryUrl && (
                <Link
                  href={projectData.frontmatterData.repositoryUrl}
                  umamiEvent={`repo-${params.slug}`}
                  className="whitespace-nowrap"
                >
                  <span className="md:hidden">github</span>
                  <span className="hidden md:inline">
                    {translation("links.github")}
                  </span>
                </Link>
              )}

              {v1Url && (
                <Link
                  href={v1Url}
                  umamiEvent={`live-site-v1-${params.slug}`}
                  className="whitespace-nowrap"
                >
                  {translation("links.v1")}
                </Link>
              )}

              {playStoreUrl === "soon" && liveUrl ? (
                <StoreSoon
                  label={translation("links.playStore")}
                  title={translation("storeSoon.title")}
                  text={translation("storeSoon.text", { title })}
                  cta={translation("storeSoon.cta")}
                  close={translation("storeSoon.close")}
                  signupUrl={`${liveUrl}#playtest`}
                  slug={params.slug}
                />
              ) : (
                playStoreUrl && (
                  <Link
                    href={playStoreUrl}
                    umamiEvent={`play-store-${params.slug}`}
                    className="whitespace-nowrap"
                  >
                    {translation("links.playStore")}
                  </Link>
                )
              )}

              {liveUrl && (
                <Link
                  href={liveUrl}
                  umamiEvent={`live-site-${params.slug}`}
                  className="relative whitespace-nowrap"
                >
                  <span className="md:hidden">
                    {translation(
                      isLanding ? "links.landingShort" : "links.liveShort",
                    )}
                  </span>
                  <span className="hidden md:inline">
                    {translation(isLanding ? "links.landing" : "links.live")}
                  </span>{" "}
                  &nbsp;&nbsp;&nbsp;
                  <span className="absolute -right-0.5 top-1/2 -translate-y-1/2">
                    <ArrowRight size={16} weight="regular" />
                  </span>
                </Link>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal
          className="mb-6 w-full overflow-hidden  rounded-sm opacity-[0.99]   md:mx-auto md:mb-6 md:w-2/3"
          options={{ animationDelay: 0.8 }}
          containerClassName="shadow-xl"
        >
          {projectData.frontmatterData.previewAsset ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={projectData.frontmatterData.previewPoster}
              // The poster's size gives the box its aspect ratio before the
              // video loads, so the text below doesn't jump.
              width={posterSize?.width}
              height={posterSize?.height}
              className="block h-auto w-full"
            >
              <source
                src={projectData.frontmatterData.previewAsset}
                type={
                  projectData.frontmatterData.previewAsset.endsWith(".webm")
                    ? "video/webm"
                    : "video/mp4"
                }
              />
            </video>
          ) : (
            <Image
              src={projectData.frontmatterData.mockupAsset}
              alt={projectData.frontmatterData.title}
              width={1440}
              height={900}
              sizes="(min-width: 768px) 66vw, 100vw"
              className="h-auto w-full"
            />
          )}
        </Reveal>

        {/* The white spread ends the blue block where the article starts, so on
            phones its edge doesn't cut through the first heading */}
        <div className="w-full overflow-x-hidden bg-white shadow-[0_0_0_100vmax_white] [clip-path:inset(0_-100vmax)] md:mx-auto md:w-2/3">
          <Markdown>{projectData.content}</Markdown>
        </div>
        <div className=" mb-20 mt-10 w-full text-sm font-medium  italic opacity-70 md:mx-auto md:w-2/3 md:text-center md:text-base">
          {translation("lastUpdate")}:{" "}
          <span className="font-bold">
            {new Date(projectData.frontmatterData.editedAt).toLocaleDateString(
              params.lang,
              {
                month: "long",
                day: "numeric",
                year: "numeric",
              },
            )}
          </span>
        </div>
      </div>
    </article>
  );
}
