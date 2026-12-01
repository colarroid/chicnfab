import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  const newIn = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  return (
    <>
      <section className="hero">
        <Placeholder className="hero-media" />
        <div className="hero-copy">
          <span className="eyebrow light">The new season</span>
          <h1 className="serif">Resort 2027</h1>
          <Link href="/collections/new-arrivals" className="link-under light">Discover the collection</Link>
        </div>
      </section>

      <section className="split">
        <Link href="/collections/dresses" className="split-item">
          <Placeholder className="ratio-portrait" />
          <div className="split-copy">
            <h2 className="serif">Evening</h2>
            <span className="link-under light">Shop dresses</span>
          </div>
        </Link>
        <Link href="/collections/bridal" className="split-item">
          <Placeholder className="ratio-portrait" />
          <div className="split-copy">
            <h2 className="serif">Bridal</h2>
            <span className="link-under light">Explore bridal</span>
          </div>
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="serif">New arrivals</h2>
          <Link href="/collections/new-arrivals" className="link-under">View all</Link>
        </div>
        <div className="grid">
          {newIn.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="editorial">
        <Placeholder className="editorial-media" />
        <div className="editorial-copy">
          <span className="eyebrow">The house</span>
          <h2 className="serif">Made by hand, worn for a lifetime</h2>
          <p>Every piece is cut, embroidered and finished in our atelier. Book a private appointment to see the collection in person.</p>
          <Link href="#" className="btn btn-outline">Book an appointment</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="serif">Accessories</h2>
          <Link href="/collections/accessories" className="link-under">View all</Link>
        </div>
        <div className="grid">
          {PRODUCTS.filter((p) => p.collection === "accessories").slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>
    </>
  );
}
