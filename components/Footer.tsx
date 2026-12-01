"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/brand";

export default function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="footer">
      <div className="footer-news">
        <span className="eyebrow">Newsletter</span>
        <h3 className="serif">Be the first to know about new collections</h3>
        {done ? (
          <p>Thank you for signing up.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="news-form">
            <input type="email" required placeholder="Email address" aria-label="Email address" />
            <button className="btn btn-solid">Sign up</button>
          </form>
        )}
      </div>
      <div className="footer-cols">
        <div>
          <span className="eyebrow">Client services</span>
          <Link href="#">Contact us</Link>
          <Link href="#">Shipping</Link>
          <Link href="#">Returns &amp; exchanges</Link>
          <Link href="#">Size guide</Link>
        </div>
        <div>
          <span className="eyebrow">Shop</span>
          <Link href="/collections/new-arrivals">New arrivals</Link>
          <Link href="/collections/dresses">Dresses</Link>
          <Link href="/collections/bridal">Bridal</Link>
          <Link href="/collections/accessories">Accessories</Link>
        </div>
        <div>
          <span className="eyebrow">The house</span>
          <Link href="#">Our story</Link>
          <Link href="#">Book an appointment</Link>
          <Link href="#">Careers</Link>
        </div>
        <div>
          <span className="eyebrow">Follow</span>
          <Link href="#">Instagram</Link>
          <Link href="#">TikTok</Link>
          <Link href="#">Pinterest</Link>
        </div>
      </div>
      <div className="footer-base">
        <span className="wordmark small">{BRAND.name}</span>
        <span className="muted small">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span className="muted small"><Link href="#">Privacy</Link> · <Link href="#">Terms</Link></span>
      </div>
    </footer>
  );
}
