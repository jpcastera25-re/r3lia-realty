import Link from "next/link";
import { pageMetadata, site } from "@/lib/site";
import styles from "./havn.module.css";

export const metadata = pageMetadata({
  title: "HAVN",
  description: `${site.havn.summary} Built and operated by R3LIA Realty.`,
  path: "/havn"
});

export default function HavnPage() {
  const { havn, legal } = site;

  return (
    <>
      <section className={`page-intro ${styles.intro}`} aria-labelledby="havn-title">
        <div className="site-container">
          <p className="section-label">HAVN, built by R3LIA</p>
          <h1 className="page-title" id="havn-title">A workspace for <em>home decisions.</em></h1>
          <p className="section-copy">{havn.summary}</p>
          <div className="action-row">
            <a className="button button-accent" href={havn.url}>Explore HAVN</a>
          </div>
        </div>
      </section>

      <div className={`site-container ${styles.details}`}>
        <section className={styles.detail} aria-labelledby="availability-heading">
          <h2 id="availability-heading">Agent access</h2>
          <div>
            <p>{havn.availability}</p>
            <p>{havn.trialDetails}</p>
            <a className="text-link" href={havn.afterThreeWorkspacesUrl}>How does the free trial work?</a>
          </div>
        </section>

        <section className={styles.detail} aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Agent visibility and privacy</h2>
          <div>
            <p>
              Agents can see saved homes, comparisons, activity and requests or questions a buyer chooses to send them.
              A buyer&rsquo;s private notes and Ask HAVN conversations stay private from agents. HAVN staff may access workspace
              data when needed to operate the service, fix problems or respond to security issues.
            </p>
            <a className="text-link" href={new URL("/privacy", havn.url).href}>HAVN Privacy Policy</a>
          </div>
        </section>

        <section className={styles.detail} aria-labelledby="operator-heading">
          <h2 id="operator-heading">Operator and brokerage</h2>
          <div>
            <p>{havn.operatorStatement} Agents stay with their own brokerages. Any brokerage relationship with R3LIA Realty is established separately from using HAVN.</p>
            <p className={styles.license}>{legal.licenseLine}</p>
            <Link className="text-link" href="/contact">Contact R3LIA</Link>
          </div>
        </section>

        <section className={styles.detail} aria-labelledby="listing-heading">
          <h2 id="listing-heading">Listing information</h2>
          <div>
            <p>
              Home listings carry their own source and brokerage disclosures. Listings shown in HAVN identify the listing
              brokerage and how to reach it. Information is deemed reliable but not guaranteed and should be independently verified.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
