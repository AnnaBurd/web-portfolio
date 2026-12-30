"use client";

import { fontSecondary } from "@/app/fonts";
import ButtonLink from "../../../components/ui/ButtonLink";
import { Locale } from "@/app/i18n/i18n-config";
import { useTranslation } from "@/app/i18n/client";
import { keepTogether } from "@/app/typography";

type Props = {
  lang: Locale;
};

const Hero: React.FC<Props> = ({ lang }) => {
  const translation = useTranslation(lang, "home").t;
  const translationCommon = useTranslation(lang, "common").t;

  // The first sentence gets its own line when the screen is wide enough
  const intro = keepTogether(translation("intro"));
  const firstEnd = intro.indexOf(". ") + 1;

  return (
    <section className="relative flex min-h-[85svh] w-full md:min-h-[100svh]">
      <div className=" absolute inset-[--inset] z-0 bg-[--background-accent]"></div>
      <div className="wrapper  z-10 flex w-full items-center justify-stretch ">
        <div className="4xl:pb-60 4xl:pt-40 mb-10 mt-16 sideways:mb-6 sideways:mt-20">
          <h1
            className={
              fontSecondary.className +
              ` hero-title rise-in mb-6 font-black leading-tight sideways:mb-3 sideways:text-[1.9rem]`
            }
          >
            <span
              dangerouslySetInnerHTML={{
                __html: translation("h1", {
                  interpolation: { escapeValue: false },
                }),
              }}
            ></span>
          </h1>
          <p className="rise-in mb-12 max-w-prose text-base leading-7 [--delay:0.15s] [text-wrap:balance] sideways:mb-5 sideways:text-base sideways:leading-7 md:text-lg md:leading-loose">
            <span className="md:block">{intro.slice(0, firstEnd)}</span>
            {intro.slice(firstEnd)}
          </p>

          <div className="rise-in [--delay:0.3s]">
            <ButtonLink
              href="#portfolio"
              className=" min-w-[clamp(10rem,15vw,15rem)]"
            >
              {translationCommon("btn.work")}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
