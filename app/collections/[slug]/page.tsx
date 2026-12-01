import { notFound } from "next/navigation";
import { COLLECTIONS, getCollection, productsIn } from "@/lib/products";
import CollectionGrid from "./CollectionGrid";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: getCollection(slug)?.name ?? "Collection" };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  return (
    <div className="page">
      <div className="collection-head">
        <h1 className="serif">{c.name}</h1>
        <p className="muted">{c.blurb}</p>
      </div>
      <CollectionGrid products={productsIn(slug)} />
    </div>
  );
}
