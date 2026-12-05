import { InquiryForm } from "@/components/InquiryForm";
import { pageMetadata, site } from "@/lib/site";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with R3LIA Realty about HAVN, real estate technology, or the company.",
  path: "/contact"
});

export default function ContactPage() {
  const { email, phone, phoneHref } = site.contact;

  return (
    <section className={"page-intro " + styles.contactPage} aria-labelledby="contact-title">
      <div className={"site-container " + styles.layout}>
        <div className={styles.intro}>
          <p className="section-label">Contact</p>
          <h1 className="page-title" id="contact-title">What could <em>work better?</em></h1>
          <p className={"section-copy " + styles.copy}>
            Ask us about HAVN, or tell us what you keep doing twice when you work with a buyer.
          </p>
          <address className={styles.direct}>
            <a className="text-link" href={"mailto:" + email}>{email}</a>
            <a className="text-link" href={phoneHref}>{phone}</a>
          </address>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
