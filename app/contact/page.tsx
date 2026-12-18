import { pageMetadata, site } from "@/lib/site";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with R3LIA Realty about HAVN, real estate technology, or the company.",
  path: "/contact"
});

export default function ContactPage() {
  const { email, phone, phoneHref } = site.contact;
  const emailHref = "mailto:" + email;

  return (
    <section className={"page-intro " + styles.contactPage} aria-labelledby="contact-title">
      <div className={"site-container " + styles.layout}>
        <div className={styles.intro}>
          <p className="section-label">Contact</p>
          <h1 className="page-title" id="contact-title">What could <em>work better?</em></h1>
          <p className={"section-copy " + styles.copy}>
            Ask us about HAVN, or tell us what you keep doing twice when you work with a buyer.
          </p>
        </div>
        <div className={styles.card}>
          <h2 className={styles.formTitle}>Let’s talk.</h2>
          <address className={styles.direct}>
            <div>
              <p>Email us</p>
              <a className="text-link" href={emailHref}>
                {email}<span aria-hidden="true">↗</span>
              </a>
            </div>
            <div>
              <p>Call us</p>
              <a className="text-link" href={phoneHref}>
                {phone}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </address>
          <a className="button button-primary" href={emailHref}>
            Get in touch<span aria-hidden="true">&nbsp;→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
