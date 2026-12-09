import { site } from "@/data/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.orbit} aria-hidden="true"><span className={styles.orbitDot} /></div>
      <div className={styles.container}>
        <span className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          Available for opportunities
        </span>
        <h1 className={styles.name}>
          <span>{site.name.split(" ")[0]}</span>{" "}
          <span className={styles.nameAccent}>{site.name.split(" ").slice(1).join(" ")}</span>
        </h1>
        <p className={styles.title}>{site.title}</p>
        <p className={styles.tagline}>{site.tagline}</p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primary}>
            View my work
          </a>
          <a
            href={site.resumeUrl}
            className={styles.secondary}
            download={site.resumeFileName}
          >
            Download CV
          </a>
        </div>
        <p className={styles.scrollCue}><span aria-hidden="true" />Scroll to explore</p>
      </div>
    </section>
  );
}
