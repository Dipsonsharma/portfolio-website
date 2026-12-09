import Section from "@/components/Section/Section";
import { certifications, experience } from "@/data/experience";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <Section
      id="education"
      label="Education"
      title="Study & practice"
      subtitle="Where I am learning, and how I am applying it."
    >
      <div className={styles.list}>
        {experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className={styles.item}>
            <div className={styles.main}>
              <h3 className={styles.role}>{item.role}</h3>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.description}>{item.description}</p>
            </div>
            <time className={styles.period}>{item.period}</time>
          </article>
        ))}
      </div>
      <div className={styles.certs}>
        <h3 className={styles.certsTitle}>Certificates</h3>
        <ul className={styles.certList}>
          {certifications.map((cert) => (
            <li key={cert} className={styles.cert}>
              {cert}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
