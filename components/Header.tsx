import Link from "next/link";
import { site, fullName } from "@/content/site";
import { Arrow } from "./Text";
import LogoMark from "./LogoMark";

const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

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
        <nav>
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} className="menu__link" style={{ ["--i" as string]: i }}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <div className="menu__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
