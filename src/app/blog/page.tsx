import Link from "next/link";
import { blogPosts } from "@/data/blog";
import styles from "./page.module.css";

export const metadata = {
  title: "Notes | Dipson Sharma",
  description: "Notes on machine learning, responsible AI, and learning in public.",
};

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link href="/" className={styles.back}>
          ← Back home
        </Link>
        <h1 className={styles.title}>Notes</h1>
        <p className={styles.subtitle}>
          Short write-ups from projects, study, and learning in public.
        </p>
        <div className={styles.list}>
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
              <div className={styles.meta}>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span>{post.readTime}</span>
              </div>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
