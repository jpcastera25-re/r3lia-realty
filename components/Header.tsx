"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/#approach", label: "Our approach" },
  { href: "/havn", label: "HAVN" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="wordmark" aria-label="R3LIA Realty home">
          <span>R3LIA</span><span className="wordmark-secondary">Realty</span>
        </Link>
        <nav className="primary-nav" aria-label="Primary">
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
