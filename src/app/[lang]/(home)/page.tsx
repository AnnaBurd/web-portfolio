import Hero from "../components/hero/Hero";
import Projects from "../components/projects/Projects";
import About from "../components/About";
import { Locale } from "../../i18n/i18n-config";

type Props = {
  params: Promise<{ lang: Locale }>;
};

export default async function Home({ params }: Props) {
  const { lang } = await params;
  return (
    <main>
      <Hero lang={lang} />
      <Projects lang={lang} />
      <About lang={lang} />
    </main>
  );
}
