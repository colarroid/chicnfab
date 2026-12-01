"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/Cart";
import { getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/brand";
import Placeholder from "@/components/Placeholder";

export default function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState<string | null>(null);

  if (placed) {
    return (
      <div className="page narrow center">
        <span className="eyebrow">Order {placed}</span>
        <h1 className="serif">Thank you</h1>
        <p className="muted">This is a demo checkout, so no payment was taken. Payments get connected later.</p>
        <Link href="/" className="btn btn-outline">Continue shopping</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="page narrow center">
        <h1 className="serif">Your bag is empty</h1>
        <Link href="/collections/new-arrivals" className="btn btn-outline">Shop new arrivals</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="serif checkout-title">Checkout</h1>
      <div className="checkout">
        <form
          className="checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            setPlaced("CNF-" + Math.floor(100000 + Math.random() * 900000));
            clear();
          }}
        >
          <fieldset>
            <legend className="eyebrow">Contact</legend>
            <input required type="email" placeholder="Email" aria-label="Email" />
          </fieldset>
          <fieldset>
            <legend className="eyebrow">Shipping address</legend>
            <div className="two">
              <input required placeholder="First name" aria-label="First name" />
              <input required placeholder="Last name" aria-label="Last name" />
            </div>
            <input required placeholder="Address" aria-label="Address" />
            <div className="two">
              <input required placeholder="City" aria-label="City" />
              <input required placeholder="Postcode" aria-label="Postcode" />
            </div>
            <input required placeholder="Country" aria-label="Country" />
            <input placeholder="Phone (optional)" aria-label="Phone" />
          </fieldset>
          <fieldset>
            <legend className="eyebrow">Payment</legend>
            <div className="pay-note muted small">Payments are not connected yet. Placing an order here is a demo.</div>
          </fieldset>
          <button className="btn btn-solid full">Place order · {formatPrice(subtotal)}</button>
        </form>

        <aside className="summary">
          <span className="eyebrow">Order summary</span>
          <ul className="drawer-lines">
            {lines.map((l, i) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={i} className="line">
                  <Placeholder className="line-img" />
                  <div className="line-info">
                    <span className="line-name">{p.name}</span>
                    <span className="muted">{l.color} · Size {l.size} · Qty {l.qty}</span>
                  </div>
                  <span className="line-price">{formatPrice(p.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="row"><span>Shipping</span><span>Free</span></div>
          <div className="row total"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
        </aside>
      </div>
    </div>
  );
}
