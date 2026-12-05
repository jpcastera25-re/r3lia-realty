import Link from "next/link";
import Image from "next/image";
import "./home.css";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.headline,
  description: site.description,
  path: "/"
});

const organization = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  legalName: site.legal.licensedName,
  url: site.url,
  description: site.description,
  telephone: "+17542725890",
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2719 Hollywood Boulevard #H-47",
    addressLocality: "Hollywood",
    addressRegion: "FL",
    postalCode: "33020",
    addressCountry: "US"
  },
  identifier: { "@type": "PropertyValue", propertyID: "Florida DBPR", value: site.legal.license }
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-spread">
          <div className="hero-copy">
            <h1 id="home-title">Real estate, <span>designed to </span><em>work better.</em></h1>
            <p>{site.description}</p>
            <div className="action-row">
              <a className="button button-accent" href={site.havn.url}>Explore HAVN</a>
              <a className="button button-ghost" href="#approach">Why we build</a>
            </div>
          </div>
          <picture className="table-photograph">
            <source media="(max-width: 700px)" srcSet="/images/at-the-table-phone.webp" />
            <Image src="/images/at-the-table.webp" width={1536} height={1024} loading="eager" fetchPriority="high" unoptimized
              alt="Two home photos lie beside a floor plan as an agent points out a bedroom to a buyer." />
          </picture>
        </div>
      </section>

      <section className="product-section" aria-labelledby="product-title">
        <div className="home-measure">
          <div className="product-byline">
            <p><strong>HAVN</strong><span>Built by R3LIA</span></p>
            <span>Demo workspace</span>
          </div>
          <div className="product-lead">
            <h2 id="product-title">Is the fourth bedroom worth another <em>$66,000?</em></h2>
            <p>Two homes made the shortlist. HAVN puts their differences beside what the buyer said mattered, so the next conversation can start there.</p>
          </div>
          <div className="home-product-gallery">
            <figure className="shortlist-view">
              <Image className="desktop-homes" src="/images/havn-homes-desktop.webp" width={1632} height={950} unoptimized
                alt="HAVN Compare shows 24 Cypress Lane at $389,000 with three bedrooms and 18 Palm Court at $455,000 with four." />
              <div className="phone-homes">
                <Image src="/images/havn-cypress-phone.webp" width={630} height={689} unoptimized alt="24 Cypress Lane, a sage ranch with three bedrooms, listed at $389,000." />
                <Image src="/images/havn-palm-phone.webp" width={630} height={689} unoptimized alt="18 Palm Court, a cream tile-roof house with four bedrooms, listed at $455,000." />
              </div>
            </figure>
            <div className="decision-view">
              <h3>What matters to this buyer?</h3>
              <p>Four bedrooms is the minimum. Palm Court meets it. Cypress Lane comes in $66,000 lower, one bedroom short.</p>
              <picture>
                <source media="(min-width: 701px) and (max-width: 979px)" srcSet="/images/havn-minimum-desktop.webp" width={1124} height={366} />
                <Image src="/images/havn-minimum-mobile.webp" width={632} height={582} unoptimized
                  alt="HAVN checks the saved four-bedroom minimum against both homes. Cypress Lane is marked Not Met and Palm Court is marked Supported." />
              </picture>
              <a className="text-link" href={site.havn.url}>Open HAVN</a>
            </div>
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
        <div className="home-measure approach-spread">
          <p className="section-label">Our approach</p>
          <div>
            <h2 id="approach-title">A buyer sends an agent five homes. By Friday, the hardest thing to find is why two of them mattered.</h2>
            <p>That’s the part of real estate we build for. When the reasons stay with the shortlist, an agent can pick up the conversation where it ended. The next call can go to the question that’s still open, instead of piecing the search back together.</p>
            <Link className="text-link" href="/contact">Contact R3LIA</Link>
          </div>
        </div>
      </section>
    </>
  );
}
