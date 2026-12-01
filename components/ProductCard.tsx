"use client";

import Link from "next/link";
import { useState } from "react";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/brand";
import Placeholder from "./Placeholder";
import Swatches from "./Swatches";

export default function ProductCard({ p }: { p: Product }) {
  const [color, setColor] = useState(p.colors[0]);
  const href = `/products/${p.slug}?color=${encodeURIComponent(color)}`;

  return (
    <div className="card">
      <Link href={href} className="card-media" aria-label={`${p.name}, ${color}`}>
        <Placeholder className="ratio-portrait card-a" />
        <Placeholder className="ratio-portrait card-b" />
        {p.isNew && <span className="tag">New</span>}
      </Link>
      <div className="card-info">
        <Link href={href} className="card-name">{p.name}</Link>
        <div className="card-row">
          <span className="card-price">{formatPrice(p.price)}</span>
          <Swatches colors={p.colors} value={color} onChange={setColor} max={4} />
        </div>
      </div>
    </div>
  );
}
