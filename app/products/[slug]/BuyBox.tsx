"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/brand";
import { useCart } from "@/components/Cart";
import Swatches from "@/components/Swatches";

export default function BuyBox({ p, initialColor }: { p: Product; initialColor?: string }) {
  const { add } = useCart();
  const [color, setColor] = useState(initialColor && p.colors.includes(initialColor) ? initialColor : p.colors[0]);
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [warn, setWarn] = useState(false);

  return (
    <div className="pdp-info">
      <div className="pdp-sticky">
        {p.isNew && <span className="eyebrow">New arrival</span>}
        <h1 className="serif pdp-title">{p.name}</h1>
        <p className="pdp-price">{formatPrice(p.price)}</p>

        <div className="opt">
          <span className="opt-label">Colour: <strong>{color}</strong></span>
          <Swatches colors={p.colors} value={color} onChange={setColor} size="md" />
        </div>

        {p.sizes.length > 1 && (
          <div className="opt">
            <span className="opt-label">Size (US){warn && !size && <em className="warn"> · Please choose a size</em>}</span>
            <div className="sizes">
              {p.sizes.map((s) => (
                <button key={s} className={`size ${s === size ? "on" : ""}`} onClick={() => { setSize(s); setWarn(false); }}>{s}</button>
              ))}
            </div>
            <a href="#" className="link-under small">Size guide</a>
          </div>
        )}

        <button
          className="btn btn-solid full"
          onClick={() => {
            if (!size) return setWarn(true);
            add({ slug: p.slug, color, size });
          }}
        >
          Add to bag
        </button>
        <button className="btn btn-outline full">Book an appointment</button>

        <p className="pdp-desc">{p.description}</p>

        <details open>
          <summary>Details</summary>
          <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </details>
        <details>
          <summary>Shipping &amp; returns</summary>
          <p>Complimentary shipping on all orders. Returns are free within 14 days of delivery.</p>
        </details>
        <details>
          <summary>Care</summary>
          <p>Store on a padded hanger in the garment bag provided. Professional cleaning only.</p>
        </details>
      </div>
    </div>
  );
}
