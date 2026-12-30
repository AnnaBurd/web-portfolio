import Reveal from "@/app/components/reveal/Reveal";
import RevealGroup from "@/app/components/reveal/RevealGroup";
import { fontSecondary } from "@/app/fonts";
import { Locale } from "@/app/i18n/i18n-config";
import { getTranslation } from "@/app/i18n/server";
import { keepTogether } from "@/app/typography";

type Props = {
  lang: Locale;
};

const About: React.FC<Props> = async ({ lang }) => {
  const translation = (await getTranslation(lang, "home")).t;

  return (
    <section className="wrapper !pt-14 sideways:!pt-10 md:!pt-[clamp(6rem,14vh,11rem)]">
      <RevealGroup className="gap-x flex flex-col items-start lg:flex-row">
        {/* The marker comes last, once both topics are there */}
        <Reveal className="flex-1 [--marker-delay:2s]">
          <h2
            className={
              fontSecondary.className +
              `  font-black leading-tight sideways:mb-0 md:mb-4`
            }
          >
            <span
              dangerouslySetInnerHTML={{
                __html: translation("about.title", {
                  interpolation: { escapeValue: false },
                }),
              }}
            ></span>
          </h2>
        </Reveal>
        <div className="flex-1 pb-16 pt-6 sideways:pt-3 md:pt-8">
          <Reveal delay={0.6}>
            <h3 className="mb-2 text-xl font-medium sideways:mb-1 sideways:text-xl md:mb-4 md:text-3xl">
              {translation("about.p1.title")}
            </h3>

            <p className="mb-2 text-[0.95rem] leading-relaxed [text-wrap:balance] sideways:text-[0.95rem] sideways:leading-normal  md:max-w-prose md:text-base md:tracking-wide ">
              {keepTogether(translation("about.p1.text"))}
            </p>
          </Reveal>

          <Reveal delay={1.25}>
            <h3 className="mb-2 mt-6 text-xl font-medium sideways:mb-1 sideways:mt-4 sideways:text-xl md:mb-4 md:mt-14 md:text-3xl">
              {translation("about.p2.title")}
            </h3>
            <p className="mb-2 text-[0.95rem] leading-relaxed [text-wrap:balance] sideways:text-[0.95rem] sideways:leading-normal  md:max-w-prose md:text-base md:tracking-wide ">
              {keepTogether(translation("about.p2.text"))}
            </p>
          </Reveal>
        </div>
      </RevealGroup>
    </section>
  );
};

export default About;
