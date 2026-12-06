import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-intro">
      <div className="site-container">
        <h1 className="page-title">Page unavailable</h1>
        <p className="section-copy">The address may have changed, or the page may have been removed.</p>
        <Link className="button button-primary mt-7" href="/">Return to R3LIA Realty</Link>
      </div>
    </section>
  );
}
