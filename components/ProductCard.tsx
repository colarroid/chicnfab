import Link from "next/link";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/brand";
import Placeholder from "./Placeholder";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="card">
      <div className="card-media">
        <Placeholder className="ratio-portrait card-a" />
        <Placeholder className="ratio-portrait card-b" />
        {p.isNew && <span className="tag">New</span>}
      </div>
      <div className="card-info">
        <span className="card-name">{p.name}</span>
        <span className="card-price">{formatPrice(p.price)}</span>
        <span className="swatches">
          {p.colors.length} {p.colors.length === 1 ? "colour" : "colours"}
        </span>
      </div>
    </Link>
  );
}
