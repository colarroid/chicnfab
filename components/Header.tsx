"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAV } from "@/lib/nav";
import { PRODUCTS } from "@/lib/products";
import { useCart } from "./Cart";
import "./nav.css";

export default function Header() {
  const { count, setOpen: setBagOpen } = useCart();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [hover, setHover] = useState<number | null>(null); // desktop panel
  const [menu, setMenu] = useState(false); // phone/tablet side menu
  const [sub, setSub] = useState<number | null>(null); // side menu level two
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close everything when the page changes.
  useEffect(() => {
    setHover(null);
    setMenu(false);
    setSub(null);
    setSearch(false);
    setQ("");
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      setSearch(false);
      setHover(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => {
    setMenu(false);
    setTimeout(() => setSub(null), 350);
  };

  const mode = hover !== null ? "dark" : isHome && !scrolled && !search ? "overlay" : "solid";
  const results = q.trim() ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : [];
  const panel = hover !== null ? NAV[hover] : null;

  return (
    <>
      <header className={`hdr hdr-${mode} ${isHome ? "hdr-home" : ""}`} onMouseLeave={() => setHover(null)}>
        <div className="hdr-row">
          <div className="hdr-left">
            <button className="hdr-icon tablet-down" onClick={() => setMenu(true)} aria-label="Open menu">
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M0 1h20M0 7h20M0 13h12" /></svg>
            </button>
            <button className="hdr-icon tablet-down" onClick={() => setSearch((s) => !s)} aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.5" cy="10.5" r="7.5" /><path d="M21 21l-5-5" /></svg>
            </button>
            <nav className="hdr-links desktop-up" aria-label="Main">
              {NAV.map((item, i) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => { setHover(i); setSearch(false); }}
                  onFocus={() => setHover(i)}
                  className={hover === i ? "on" : ""}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" className="hdr-logo" onMouseEnter={() => setHover(null)}><Logo /></Link>

          <div className="hdr-right" onMouseEnter={() => setHover(null)}>
            <Link href="#" className="desktop-up">Customer Care</Link>
            <button className="hdr-icon desktop-up" onClick={() => setSearch((s) => !s)} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10.5" cy="10.5" r="7" /><path d="M20.5 20.5l-5-5" /></svg>
            </button>
            <Link href="#" className="hdr-icon desktop-up" aria-label="Sign in">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.4-4 4.4-6 8-6s6.6 2 8 6" /></svg>
            </Link>
            <button className="hdr-icon hdr-bag" onClick={() => setBagOpen(true)} aria-label={`Bag, ${count} items`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4.5 8h15l-1.2 13H5.7L4.5 8z" /><path d="M8.5 8V6.5a3.5 3.5 0 017 0V8" /></svg>
              {count > 0 && <span className="hdr-count">{count}</span>}
            </button>
          </div>
        </div>

        {panel && (
          <div className="mega desktop-up" onMouseEnter={() => setHover(hover)}>
            <div className="mega-cols">
              {panel.groups.map((g) => (
                <div key={g.title} className="mega-col">
                  <span className="grp-title">{g.title}</span>
                  {g.links.map((l) => (
                    <Link key={l.label} href={l.href} onClick={() => setHover(null)}>{l.label}</Link>
                  ))}
                </div>
              ))}
            </div>
            <Link href={panel.href} className="mega-title" onClick={() => setHover(null)}>{panel.label}</Link>
          </div>
        )}

        {search && (
          <div className="search-panel">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" />
            {results.length > 0 && (
              <ul className="search-results">
                {results.map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
                ))}
              </ul>
            )}
            {q.trim() && results.length === 0 && <p className="muted">Nothing found for “{q}”.</p>}
          </div>
        )}
      </header>

      {/* Phone and tablet menu */}
      <div className={`scrim ${menu ? "show" : ""}`} onClick={closeMenu} />
      <aside className={`side ${menu ? "show" : ""}`} aria-hidden={!menu} aria-label="Menu">
        <button className="side-close" onClick={closeMenu} aria-label="Close menu">
          <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.2"><path d="M1 1l10 10M11 1L1 11" /></svg>
        </button>

        <div className={`side-track ${sub !== null ? "deep" : ""}`}>
          <div className="side-level">
            <nav className="side-top">
              {NAV.map((item, i) => (
                <button key={item.label} onClick={() => setSub(i)}>{item.label}</button>
              ))}
            </nav>
            <div className="side-util">
              <Link href="#" onClick={closeMenu}>Customer Care</Link>
              <Link href="#" onClick={closeMenu}>Sign In</Link>
            </div>
          </div>

          <div className="side-level">
            {sub !== null && (
              <>
                <button className="side-back" onClick={() => setSub(null)}>
                  <svg width="7" height="12" viewBox="0 0 7 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 1L1 6l5 5" /></svg>
                  Back
                </button>
                <Link href={NAV[sub].href} className="side-title" onClick={closeMenu}>{NAV[sub].label}</Link>
                {NAV[sub].groups.map((g) => (
                  <div key={g.title} className="side-grp">
                    <span className="grp-title">{g.title}</span>
                    {g.links.map((l) => (
                      <Link key={l.label} href={l.href} onClick={closeMenu}>{l.label}</Link>
                    ))}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
