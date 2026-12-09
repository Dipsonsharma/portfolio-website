import Section from "@/components/Section/Section";
import { site } from "@/data/site";
import { certifications } from "@/data/experience";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section
      id="about"
      label="About"
      title="A bit about me"
      subtitle="BSc. CSIT student focused on AI, machine learning, and evidence-based problem solving."
    >
      <div className={styles.content}>
        <div className={styles.text}>
          <p>
            Hi, I&apos;m {site.name.split(" ")[0]}. I&apos;m pursuing a BSc. CSIT
            degree and am currently in my fifth semester, with a clear direction toward
            artificial intelligence, machine learning, and data-driven work.
          </p>
          <p>
            I bring a practical foundation in Python, PHP, C, and C++, and I
            treat projects as investigations: understand the data, test ideas,
            and learn from results. I&apos;m especially motivated by responsible
            AI — asking better questions, checking claims, and turning evidence
            into insight that can help people and communities.
          </p>
        </div>
        <aside className={styles.highlight}>
          <h3 className={styles.highlightTitle}>Quick facts</h3>
          <dl className={styles.facts}>
            <div>
              <dt className={styles.factLabel}>Focus</dt>
              <dd className={styles.factValue}>AI / ML &amp; data science</dd>
            </div>
            <div>
              <dt className={styles.factLabel}>Education</dt>
              <dd className={styles.factValue}>BSc. CSIT · 5th semester</dd>
            </div>
            <div>
              <dt className={styles.factLabel}>Campus</dt>
              <dd className={styles.factValue}>Lumbini ICT Campus</dd>
            </div>
            <div>
              <dt className={styles.factLabel}>Location</dt>
              <dd className={styles.factValue}>{site.location}</dd>
            </div>
            <div>
              <dt className={styles.factLabel}>Certificates</dt>
              <dd className={styles.factValue}>{certifications.join(" · ")}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
