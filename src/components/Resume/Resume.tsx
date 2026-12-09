import Section from "@/components/Section/Section";
import { site } from "@/data/site";
import styles from "./Resume.module.css";

export default function Resume() {
  return (
    <Section
      id="resume"
      label="Curriculum vitae"
      title="Download my CV"
      subtitle="The same document I use for applications, available as a PDF."
    >
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Profile, education, skills, certificates, and selected projects in
            one easy-to-read PDF.
          </p>
        </div>
        <div className={styles.actions}>
          <a
            href={site.resumeUrl}
            className={styles.primary}
            download={site.resumeFileName}
          >
            Download PDF
          </a>
        </div>
      </div>
    </Section>
  );
}
