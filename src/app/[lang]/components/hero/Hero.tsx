"use client";

import { fontSecondary } from "@/app/fonts";
import ButtonLink from "../../../components/ui/ButtonLink";
import { Locale } from "@/app/i18n/i18n-config";
import { useTranslation } from "@/app/i18n/client";
import { keepTogether } from "@/app/typography";
import { cubicBezier, motion } from "framer-motion";
import { useContext, useEffect, useRef } from "react";
import { Context } from "@/app/context/context-provider";

type Props = {
  lang: Locale;
};

const headingVariants = {
  initial: { opacity: 0, y: 70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.4,
      duration: 0.6,
      ease: cubicBezier(0.17, 0.55, 0.55, 1),
    },
  },
};

const textVariants = {
  initial: { opacity: 0, y: 70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.45,
      duration: 0.55,
      ease: cubicBezier(0.17, 0.55, 0.55, 1),
    },
  },
};

const buttonVariants = {
  initial: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5,
      duration: 0.5,
      ease: cubicBezier(0.17, 0.55, 0.55, 1),
    },
  },
};

const Hero: React.FC<Props> = ({ lang }) => {
  const translation = useTranslation(lang, "home").t;
  const translationCommon = useTranslation(lang, "common").t;

  // The first sentence gets its own line when the screen is wide enough
  const intro = keepTogether(translation("intro"));
  const firstEnd = intro.indexOf(". ") + 1;

  const { loadingAnimationState } = useContext(Context);

  // Show the highlight animation only when the page has loaded
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (loadingAnimationState === "running") {
      headingRef.current?.setAttribute("data-highlight", "false");
    }

    if (loadingAnimationState === "finished") {
      setTimeout(() => {
        headingRef.current?.setAttribute("data-highlight", "true");
      }, 1600);
    }

    if (loadingAnimationState === "skipped") {
      headingRef.current?.setAttribute("data-highlight", "true");
    }
  }, [loadingAnimationState]);

  return (
    <section className="relative flex min-h-[85svh] w-full md:min-h-[100svh]">
      <div className=" absolute inset-[--inset] z-0 bg-[--background-accent]"></div>
      <div className="wrapper  z-10 flex w-full items-center justify-stretch ">
        <motion.div
          className="4xl:pb-60 4xl:pt-40 mb-10 mt-16 will-change-transform"
          animate={loadingAnimationState !== "running" ? "visible" : "initial"}
        >
          <motion.h1
            ref={headingRef}
            variants={headingVariants}
            className={
              fontSecondary.className + ` mb-6 font-black leading-tight`
            }
          >
            <span
              dangerouslySetInnerHTML={{
                __html: translation("h1", {
                  interpolation: { escapeValue: false },
                }),
              }}
            ></span>
          </motion.h1>
          <motion.p
            variants={textVariants}
            className="mb-12 max-w-prose text-base leading-7 opacity-80 [text-wrap:balance] md:text-lg md:leading-loose"
          >
            <span className="md:block">{intro.slice(0, firstEnd)}</span>
            {intro.slice(firstEnd)}
          </motion.p>

          <motion.div variants={buttonVariants}>
            <ButtonLink
              href="#portfolio"
              className=" min-w-[clamp(10rem,15vw,15rem)]"
            >
              {translationCommon("btn.work")}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
