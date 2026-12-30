import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image, { getImageProps } from "next/image";
import Link from "next/link";

import { Locale } from "@/app/i18n/i18n-config";
import { getTranslation } from "@/app/i18n/server";
import { ProjectData } from "@/app/Model";
import { imageSizes } from "@/app/screens";

import Dots from "./Dots";
import LiveCard from "./LiveCard";
import styles from "./ProjectPicture.module.css";

type Props = {
  data: ProjectData;
  lang: Locale;
};

const mockupSizes = `(min-width: 1536px) 600px, ${imageSizes("50vw", "100vw")}`;

/** The project's picture, live or still, as a link to its case study. */
const ProjectPicture: React.FC<Props> = async ({ data, lang }) => {
  const translation = (await getTranslation(lang, "common")).t;
  const mockupAlt = translation("mockupAlt", {
    title: data.title,
    interpolation: { escapeValue: false },
  });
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
    <Link
      href={`/${lang}/work/${data.slug}`}
      scroll={true}
      className={`${styles.preview} relative block aspect-[5/4] w-full`}
    >
      <span className={styles.stage}>
        {data.card ? (
          <LiveCard card={data.card} alt={mockupAlt} sizes={mockupSizes} />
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
      <div
        className={`absolute bottom-[-1.5rem] left-[-1.5rem] h-[45%]   min-h-[10rem] text-[rgb(var(--text-rgb))] opacity-30  md:bottom-[-1.8rem] md:left-[-1.9rem]`}
      >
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
  );
};

export default ProjectPicture;
