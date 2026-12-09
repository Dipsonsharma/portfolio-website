import Link from "next/link";
import { site } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {year} {site.name}. Built with Next.js.
        </p>
        <div className={styles.links}>
          <a
            href={site.github}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={site.resumeUrl} className={styles.link} download={site.resumeFileName}>
            CV
          </a>
          <Link href="/blog" className={styles.link}>
            Notes
          </Link>
        </div>
      </div>
    </footer>
  );
}
