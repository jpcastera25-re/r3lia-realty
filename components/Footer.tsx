import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const { contact, legal, havn } = site;

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="wordmark" aria-label="R3LIA Realty home">
              <span>R3LIA</span><span className="wordmark-secondary">Realty</span>
            </Link>
            <p className="footer-identity">{legal.identity}</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <Link href="/#approach">Our approach</Link>
            <Link href="/havn">About HAVN</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <address className="footer-links">
            <span>{contact.brokerName}, {contact.brokerTitle}</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <span>{contact.address}</span>
          </address>
        </div>
        <div className="footer-bottom">
          <span>{legal.licenseLine}</span>
          <span>{legal.housing}</span>
          <a href={havn.url}>Visit HAVN</a>
        </div>
      </div>
    </footer>
  );
}
