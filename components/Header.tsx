import type { ReactNode } from "react";
import Link from "next/link";
import { site, fullName } from "@/content/site";
import { Arrow } from "./Text";
import LogoMark from "./LogoMark";

const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Portfolio" },
  { href: "/#about", label: "About me" },
  { href: "/#contact", label: "Contact" },
];

const icons: Record<string, ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M4.2 9h3.4v11H4.2zM5.9 3.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h3.3v1.5c.5-.9 1.700-1.800 3.500-1.800 3.400 0 4 2.200 4 5.100V20h-3.400v-5.500c0-1.300 0-3-1.900-3s-2.100 1.400-2.100 2.900V20H10z" />
    </svg>
  ),
  Behance: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d="M2.5 6h5a3 3 0 0 1 0 6h-5zM2.5 12h5.500a3 3 0 0 1 0 6H2.500zM14.500 6.500h5M13.500 14h8a4 4 0 1 0-1.200 3" />
    </svg>
  ),
  Dribbble: (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.500 3.700c3.500 4.300 5.800 9.800 6.800 16.700M3.100 10.700c6 .2 11.400-1 15.300-5.300M5.500 18.400c3-4.700 8.700-6.700 15.400-5" />
    </svg>
  ),
};

export default function Header() {
  return (
    <>
      <header className="header" data-header>
        <Link href="/" className="brand" aria-label={`${fullName} — home`}>
          <span className="brand__mark">
            <LogoMark />
          </span>
          <span className="brand__text">
            <b>{fullName}</b>
            <small>{site.role}</small>
          </span>
        </Link>

        <div className="header__end">
          <Link href="/work" className="btn btn--ghost btn--sm header__projects" data-magnetic="0.25">
            Portfolio
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn--dark btn--sm" data-magnetic="0.25">
            Let&apos;s talk <span className="btn__ico"><Arrow /></span>
          </a>
          <button className="burger" data-menu-toggle aria-label="Menu" aria-expanded="false">
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="menu" data-menu>
        <nav aria-label="Main">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} className="menu__link" style={{ ["--i" as string]: i }}>
              <span className="menu__mask">
                <b>{n.label}</b>
              </span>
              <Arrow />
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`} className="menu__cta">
            Email me <Arrow />
          </a>
          <div className="menu__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                {icons[s.label] ?? s.short}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
