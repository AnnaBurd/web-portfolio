import { fontSecondary } from "../../fonts";
import { Locale } from "../../i18n/i18n-config";
import { getTranslation } from "../../i18n/server";
import RollingSmiley from "./RollingSmiley";
import { email } from "../contacts/Contacts";
import Link from "../ui/Link";
import { siteMeta } from "../../seo";
import { keepTogether } from "../../typography";
import Reveal from "../reveal/Reveal";
import RevealGroup from "../reveal/RevealGroup";

type Props = {
  lang: Locale;
};

const Footer: React.FC<Props> = async ({ lang }) => {
  const translation = (await getTranslation(lang, "common")).t;

  return (
    <footer className=" relative pb-[calc(var(--inset)*2)] pt-16" id="footer">
      <div className=" absolute inset-[--inset] z-0 bg-[--background-accent]"></div>
      <div className="wrapper relative z-10">
        <RevealGroup
          className="gap-x mb-40 flex flex-col items-start sideways:mb-10 md:mb-64 md:flex-row"
          startPoint="top-20"
        >
          <Reveal className="flex-1">
            <h2
              data-marker="rolled"
              className={
                fontSecondary.className + `  mb-4  font-black leading-tight`
              }
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: translation("footer.title", {
                    interpolation: { escapeValue: false },
                  }),
                }}
              ></span>

              <span className="relative">
                <span className="absolute bottom-0.5 left-4 inline-block h-[clamp(2rem,4vw,3.8rem)] w-[clamp(2.1rem,4.3vw,4.4rem)] md:left-6 lg:bottom-1">
                  <RollingSmiley />
                </span>
              </span>
            </h2>
          </Reveal>
          {/* Starts once the smiley has come to rest */}
          <Reveal className="flex-1 " delay={1.9}>
            <p className="pt-8 text-[0.95rem] leading-relaxed [text-wrap:balance] sideways:pt-2  md:max-w-prose md:text-base md:tracking-wide ">
              {keepTogether(translation("footer.text"))}
              <Link
                href={`mailto:${email}`}
                umamiEvent="contact-email"
                className="mx-1 my-0 max-md:text-sm"
              >
                {email}
              </Link>
            </p>
          </Reveal>
        </RevealGroup>
        <div className="text-xs opacity-65 md:text-sm">
          © {siteMeta[lang].authorName}, 2022 - {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
