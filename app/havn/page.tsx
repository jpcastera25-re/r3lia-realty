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
      <section className="page-intro">
        <div className="site-container">
          <p className="section-label">Built by R3LIA</p>
          <h1 className="page-title">HAVN</h1>
          <p className="section-copy">{havn.summary}</p>
          <a className={`button button-primary ${styles.action}`} href={havn.url}>
            Explore HAVN
          </a>
        </div>
      </section>

      <div className={`site-container ${styles.details}`}>
        <section aria-labelledby="availability-heading">
          <h2 id="availability-heading">Agent access</h2>
          <div>
            <p>{havn.availability}</p>
            <a href={havn.afterThreeWorkspacesUrl}>What happens after three free workspaces?</a>
          </div>
        </section>

        <section aria-labelledby="disclosures-heading">
          <h2 id="disclosures-heading">How HAVN operates</h2>
          <div className={styles.disclosureList}>
            <div>
              <h3>Operator and brokerage</h3>
              <p>{havn.operatorStatement} Any brokerage relationship with R3LIA Realty is established separately from using HAVN.</p>
              <p>{legal.licenseLine}</p>
            </div>
            <div>
              <h3>Agent visibility and privacy</h3>
              <p>
                Agents can see saved homes, comparisons, activity and requests or questions a buyer chooses to send them.
                A buyer&rsquo;s private notes and Ask HAVN conversations stay private from agents. HAVN staff may access workspace
                data when needed to operate the service, fix problems or respond to security issues.
              </p>
              <a href={new URL("/privacy", havn.url).href}>HAVN Privacy Policy</a>
            </div>
            <div>
              <h3>Listing information</h3>
              <p>
                Home listings carry their own source and brokerage disclosures. Listings shown in HAVN identify the listing
                brokerage and how to reach it. Information is deemed reliable but not guaranteed and should be independently verified.
              </p>
            </div>
            <Link href="/contact">Contact R3LIA</Link>
          </div>
        </section>
      </div>
    </>
  );
}
