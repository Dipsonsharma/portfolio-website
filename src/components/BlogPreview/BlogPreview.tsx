import Link from "next/link";
import Section from "@/components/Section/Section";
import { blogPosts } from "@/data/blog";
import styles from "./BlogPreview.module.css";

export default function BlogPreview() {
  const recentPosts = blogPosts.slice(0, 2);

  return (
    <Section
      id="blog"
      label="Notes"
      title="Recent writing"
      subtitle="Short notes on machine learning, study, and learning in public."
    >
      <div className={styles.list}>
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className={styles.card}
          >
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
            <h3 className={styles.title}>{post.title}</h3>
            <p className={styles.excerpt}>{post.excerpt}</p>
          </Link>
        ))}
      </div>
      <div className={styles.footer}>
        <Link href="/blog" className={styles.viewAll}>
          View all posts →
        </Link>
      </div>
    </Section>
  );
}
