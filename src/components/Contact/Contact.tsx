"use client";

import { FormEvent, useState } from "react";
import Section from "@/components/Section/Section";
import { site } from "@/data/site";
import styles from "./Contact.module.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <Section
      id="contact"
      label="Contact"
      title="Get in touch"
      subtitle="Open to internships, research-minded collaborations, and conversations about AI and data."
    >
      <div className={styles.layout}>
        <div>
          <p className={styles.intro}>
            The form opens your email app with a draft. You can also write
            directly — I read everything that arrives.
          </p>
          <a href={`mailto:${site.email}`} className={styles.emailLink}>
            {site.email}
          </a>
        </div>

        {submitted ? (
          <p className={styles.success} role="status">
            If your email app didn&apos;t open, send a note to {site.email}.
          </p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className={styles.input}
                autoComplete="name"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={styles.input}
                autoComplete="email"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                className={styles.textarea}
              />
            </div>
            <button type="submit" className={styles.submit}>
              Send message
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}
