import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({
  id,
  label,
  title,
  subtitle,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${className ?? ""}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.label}>{label}</span>
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
