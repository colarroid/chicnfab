"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/brand";
import Placeholder from "./Placeholder";

export type CartLine = { slug: string; color: string; size: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "qty">) => void;
  setQty: (i: number, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

const KEY = "cnf-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setLines(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add: CartCtx["add"] = (line) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === line.slug && l.color === line.color && l.size === line.size);
      if (i >= 0) return prev.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { ...line, qty: 1 }];
    });
    setOpen(true);
  };

  const setQty = (i: number, qty: number) =>
    setLines((prev) => (qty <= 0 ? prev.filter((_, j) => j !== i) : prev.map((l, j) => (j === i ? { ...l, qty } : l))));

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);

  return (
    <Ctx.Provider value={{ lines, open, setOpen, add, setQty, clear: () => setLines([]), count, subtotal }}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal, count } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "show" : ""}`} aria-hidden={!open} aria-label="Shopping bag">
        <div className="drawer-head">
          <span className="eyebrow">Shopping bag ({count})</span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close bag">✕</button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link href="/collections/new-arrivals" className="btn btn-outline" onClick={() => setOpen(false)}>
              Shop new arrivals
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l, i) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <li key={i} className="line">
                    <Placeholder className="line-img" />
                    <div className="line-info">
                      <Link href={`/products/${p.slug}`} onClick={() => setOpen(false)} className="line-name">{p.name}</Link>
                      <span className="muted">{l.color} · Size {l.size}</span>
                      <div className="qty">
                        <button onClick={() => setQty(i, l.qty - 1)} aria-label="Decrease quantity">−</button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(i, l.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                    </div>
                    <span className="line-price">{formatPrice(p.price * l.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="drawer-foot">
              <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <p className="muted small">Shipping and taxes are worked out at checkout.</p>
              <Link href="/checkout" className="btn btn-solid full" onClick={() => setOpen(false)}>Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
