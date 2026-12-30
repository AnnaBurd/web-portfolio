import RevealGroup from "@/app/components/reveal/RevealGroup";
import Project from "./Project";
import styles from "./Project.module.css";
import { Locale } from "@/app/i18n/i18n-config";
import { getProjectsData } from "@/scripts/getProjectsData";

type Props = { lang: Locale };

const Projects: React.FC<Props> = ({ lang }) => {
  const projects = getProjectsData(lang);

  return (
    <section className={`wrapper ${styles.projects}`} id="portfolio">
      {projects.map((project) => (
        <RevealGroup key={project.slug} className="flex w-full items-center">
          <Project data={project} lang={lang} />
        </RevealGroup>
      ))}
    </section>
  );
};

export default Projects;
