import Section from "@/components/Section/Section";
import { projects } from "@/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Selected work"
      subtitle="Selected work from GitHub — prediction models, experiments, and web practice."
    >
      <div className={styles.grid}>
        {projects.map((project) => (
          <article key={project.title} className={styles.card}>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
            <div className={styles.links}>
              {project.href ? (
                <a
                  href={project.href}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live demo →
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub →
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
