import Link from "next/link";
import Image from "next/image";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.headline,
  description: site.description,
  path: "/"
});

const principles = [
  {
    title: "Make decisions clearer.",
    text: "A buyer returns to the shortlist and can see why a home made it there. The next decision starts with what they already learned."
  },
  {
    title: "Keep people in sync.",
    text: "An agent picks up the conversation with the question the buyer sent and the home it came from. Both know what needs an answer."
  },
  {
    title: "Reduce repetitive work.",
    text: "Keep the homes and questions together so the next conversation can move forward without piecing everything back together from texts and tabs."
  }
];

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
        <div className="site-container hero-inner">
          <div className="hero-copy">
            <h1 id="home-title">Real estate, designed to <span>work better.</span></h1>
            <p>{site.description}</p>
            <div className="action-row">
              <a className="button button-accent" href={site.havn.url}>Explore HAVN</a>
              <a className="button button-ghost" href="#approach">Why we build</a>
            </div>
          </div>
          <div className="hero-graphic" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-frame hero-frame-back"><i /></div>
            <div className="hero-frame hero-frame-middle"><i /></div>
            <div className="hero-frame hero-frame-front registration-frame">
              <span className="hero-graphic-lines" />
              <i />
            </div>
          </div>
        </div>
      </section>

      <section className="product-section" aria-labelledby="product-title">
        <div className="site-container">
          <div className="product-heading">
            <div>
              <p className="section-label">Built by R3LIA</p>
              <h2 id="product-title">HAVN</h2>
            </div>
            <div className="product-summary">
              <h3>A workspace for buying a home.</h3>
              <p>{site.havn.summary}</p>
              <a className="text-link" href={site.havn.url}>Open HAVN</a>
            </div>
          </div>
          <figure className="product-figure">
            <div className="product-board">
              <div className="product-board-label">
                <span>HAVN Compare</span>
                <span>Demo workspace</span>
              </div>
              <div className="product-frame registration-frame">
                <picture>
                  <source media="(max-width: 650px)" srcSet="/images/havn-compare-mobile.webp" width={716} height={1576} />
                  <Image
                    src="/images/havn-compare-desktop.webp"
                    alt="HAVN Compare highlights the price and bedroom differences between two demo homes and checks each against a saved four-bedroom minimum."
                    width={1632}
                    height={1118}
                    unoptimized
                  />
                </picture>
              </div>
            </div>
            <figcaption className="product-caption">
              <strong>See what the extra bedroom costs.</strong>
              <span>In this example, the four-bedroom home costs $66,000 more. HAVN shows which home meets the buyer’s saved minimum, so the buyer and agent have a specific tradeoff to discuss.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
        <div className="site-container">
          <div className="approach-heading">
            <p className="section-label">Our approach</p>
            <h2 id="approach-title">Progress starts with how the work gets done.</h2>
          </div>
          <div className="principle-grid">
            {principles.map(({ title, text }) => (
              <div className="principle" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="connect-section" aria-labelledby="connect-title">
        <div className="site-container connect-inner">
          <div>
            <h2 id="connect-title">Connect with R3LIA.</h2>
            <p>We build technology around the everyday work of buying a home. If you have a question about our work or an idea to share, get in touch.</p>
          </div>
          <div className="action-row">
            <Link className="button button-primary" href="/contact">Contact R3LIA</Link>
            <a className="text-link" href={site.havn.url}>Explore HAVN</a>
          </div>
        </div>
      </section>
    </>
  );
}
