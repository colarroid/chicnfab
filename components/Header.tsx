"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/brand";
import { COLLECTIONS, PRODUCTS } from "@/lib/products";
import { useCart } from "./Cart";
import Placeholder from "./Placeholder";

const MENU: Record<string, string[]> = {
  "new-arrivals": ["All new arrivals", "Resort", "Spring–Summer", "Most wanted"],
  dresses: ["Day dresses", "Cocktail", "Evening gowns", "Separates"],
  bridal: ["Bridal gowns", "Reception", "Bridesmaids", "Bridal accessories"],
  accessories: ["Bags", "Earrings", "Hair", "Belts"],
};

export default function Header() {
  const { count, setOpen } = useCart();
  const [hover, setHover] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const results = q.trim()
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6)
    : [];

  return (
    <>
      <div className="announce">Complimentary shipping on all orders · Free returns within 14 days</div>
      <header className={`header ${scrolled || hover || search ? "solid" : ""}`} onMouseLeave={() => setHover(null)}>
        <div className="header-row">
          <div className="header-left">
            <button className="icon-btn mobile-only" onClick={() => setMobile(true)} aria-label="Open menu">☰</button>
            <nav className="nav desktop-only">
              {COLLECTIONS.map((c) => (
                <Link key={c.slug} href={`/collections/${c.slug}`} onMouseEnter={() => setHover(c.slug)} className={hover === c.slug ? "active" : ""}>
                  {c.name}
                </Link>
              ))}
            </nav>
          </div>
          <Link href="/" className="wordmark">{BRAND.name}</Link>
          <div className="header-right">
            <button className="icon-btn" onClick={() => setSearch((s) => !s)} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
            <Link href="/checkout" className="icon-btn desktop-only" aria-label="Account">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
            </Link>
            <button className="icon-btn bag" onClick={() => setOpen(true)} aria-label={`Shopping bag, ${count} items`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 8h14l-1 13H6L5 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>
              {count > 0 && <span className="badge">{count}</span>}
            </button>
          </div>
        </div>

        {hover && !search && (
          <div className="mega desktop-only" onMouseEnter={() => setHover(hover)}>
            <div className="mega-inner">
              <ul>
                {MENU[hover].map((item) => (
                  <li key={item}><Link href={`/collections/${hover}`} onClick={() => setHover(null)}>{item}</Link></li>
                ))}
              </ul>
              <Link href={`/collections/${hover}`} className="mega-feature" onClick={() => setHover(null)}>
                <Placeholder className="ratio-wide" />
                <span className="eyebrow">Discover {COLLECTIONS.find((c) => c.slug === hover)?.name}</span>
              </Link>
              <Link href="/collections/new-arrivals" className="mega-feature" onClick={() => setHover(null)}>
                <Placeholder className="ratio-wide" />
                <span className="eyebrow">The new season</span>
              </Link>
            </div>
          </div>
        )}

        {search && (
          <div className="search-panel">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for a dress, gown or bag" aria-label="Search products" />
            {results.length > 0 && (
              <ul className="search-results">
                {results.map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`} onClick={() => { setSearch(false); setQ(""); }}>{p.name}</Link></li>
                ))}
              </ul>
            )}
            {q.trim() && results.length === 0 && <p className="muted">Nothing found for “{q}”.</p>}
          </div>
        )}
      </header>

      <div className={`scrim ${mobile ? "show" : ""}`} onClick={() => setMobile(false)} />
      <aside className={`mobile-menu ${mobile ? "show" : ""}`} aria-hidden={!mobile}>
        <div className="drawer-head">
          <span className="eyebrow">Menu</span>
          <button className="icon-btn" onClick={() => setMobile(false)} aria-label="Close menu">✕</button>
        </div>
        <nav>
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} onClick={() => setMobile(false)}>{c.name}</Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
