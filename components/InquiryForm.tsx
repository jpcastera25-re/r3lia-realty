"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { site } from "@/lib/site";
import styles from "@/app/contact/contact.module.css";

type FormState = "idle" | "submitting" | "success" | "error";

const topics = ["HAVN", "Working together", "General inquiry"];
const email = site.contact.email;

export function InquiryForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (formState === "success") {
      successHeading.current?.focus();
    }
  }, [formState]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (formState === "submitting") {
      return;
    }

    setFormState("submitting");
    const values = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(values), sourcePage: "Contact page" })
      });

      setFormState(response.ok ? "success" : "error");
    } catch {
      setFormState("error");
    }
  }

  if (formState === "success") {
    return (
      <div className={styles.card}>
        <h2 className={styles.formTitle} tabIndex={-1} ref={successHeading}>
          Message sent.
        </h2>
        <p className={styles.status}>Thank you for getting in touch with R3LIA.</p>
      </div>
    );
  }

  const isSubmitting = formState === "submitting";

  return (
    <form className={styles.card} onSubmit={handleSubmit} aria-labelledby="inquiry-heading">
      <h2 className={styles.formTitle} id="inquiry-heading">Send a message</h2>
      <div hidden>
        <label htmlFor="companyWebsite">Company website</label>
        <input id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="fullName">Name</label>
          <input id="fullName" name="fullName" autoComplete="name" maxLength={120} required />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className={styles.wideField}>
          <label htmlFor="inquiryIntent">Topic</label>
          <select id="inquiryIntent" name="inquiryIntent" defaultValue="General inquiry">
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </div>
        <div className={styles.wideField}>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} maxLength={4000} required />
        </div>
      </div>
      {formState === "error" && (
        <p className={styles.error} role="alert">
          We couldn’t send your message. Try again or email{" "}
          <a href={"mailto:" + email}>{email}</a>.
        </p>
      )}
      <button type="submit" className="button button-primary" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
