"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/lib/products";

type Sort = "featured" | "low" | "high";

export default function CollectionGrid({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [color, setColor] = useState<string>("All");
  const colors = useMemo(() => ["All", ...Array.from(new Set(products.flatMap((p) => p.colors)))], [products]);

  const shown = useMemo(() => {
    let list = color === "All" ? products : products.filter((p) => p.colors.includes(color));
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, sort, color]);

  return (
    <>
      <div className="toolbar">
        <div className="chips">
          {colors.map((c) => (
            <button key={c} className={`chip ${c === color ? "on" : ""}`} onClick={() => setColor(c)}>{c}</button>
          ))}
        </div>
        <div className="toolbar-right">
          <span className="muted small">{shown.length} {shown.length === 1 ? "item" : "items"}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort by">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="grid">
        {shown.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
      {shown.length === 0 && (
        <p className="muted center">{products.length === 0 ? "New pieces are coming soon." : "No pieces in this colour yet."}</p>
      )}
    </>
  );
}
