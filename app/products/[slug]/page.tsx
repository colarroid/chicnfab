import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, getCollection } from "@/lib/products";
import Placeholder from "@/components/Placeholder";
import ProductCard from "@/components/ProductCard";
import BuyBox from "./BuyBox";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: getProduct(slug)?.name ?? "Product" };
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ color?: string }>;
}) {
  const { slug } = await params;
  const { color } = await searchParams;
  const p = getProduct(slug);
  if (!p) notFound();
  const col = getCollection(p.collection);
  const related = PRODUCTS.filter((x) => x.collection === p.collection && x.slug !== p.slug).slice(0, 4);

  return (
    <div className="page">
      <nav className="crumbs small muted">
        <Link href="/">Home</Link> / <Link href={`/collections/${p.collection}`}>{col?.name}</Link> / <span>{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-gallery">
          {[0, 1, 2, 3].map((i) => <Placeholder key={i} className="ratio-portrait" />)}
        </div>
        <BuyBox key={color ?? ""} p={p} initialColor={color} />
      </div>
      {related.length > 0 && (
        <section className="section">
          <div className="section-head"><h2 className="serif">You may also like</h2></div>
          <div className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </section>
      )}
    </div>
  );
}
