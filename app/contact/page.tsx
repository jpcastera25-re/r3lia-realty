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
    <section className="page-intro">
      <div className={"site-container " + styles.layout}>
        <div className={styles.intro}>
          <p className="section-label">Contact</p>
          <h1 className="page-title">Connect with R3LIA.</h1>
          <p className="section-copy">
            Get in touch about HAVN, working together, or how we approach real estate technology.
          </p>
          <address className={styles.direct}>
            <a href={"mailto:" + email}>{email}</a>
            <a href={phoneHref}>{phone}</a>
          </address>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
