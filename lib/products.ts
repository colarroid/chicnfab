export type Product = {
  slug: string;
  name: string;
  price: number;
  collection: string;
  colors: string[];
  sizes: string[];
  description: string;
  details: string[];
  isNew?: boolean;
};

export type Collection = { slug: string; name: string; blurb: string };

export const COLLECTIONS: Collection[] = [
  { slug: "new-arrivals", name: "New Arrivals", blurb: "The latest pieces from the season." },
  { slug: "dresses", name: "Dresses", blurb: "Day dresses, cocktail and evening." },
  { slug: "bridal", name: "Bridal", blurb: "Gowns and pieces for the wedding day and beyond." },
  { slug: "accessories", name: "Accessories", blurb: "Bags, earrings and finishing touches." },
  { slug: "two-piece-sets", name: "Two Piece Sets", blurb: "Matching tops and bottoms, made to be worn together." },
  { slug: "kaftans", name: "Kaftans", blurb: "Flowing kaftans for every occasion." },
  { slug: "lace-styles", name: "Lace Styles", blurb: "Lace dresses, tops and sets." },
  { slug: "chic-separates", name: "Chic Separates", blurb: "Blouses, skirts and trousers to mix and match." },
  { slug: "jumpsuits", name: "Jumpsuits", blurb: "One-piece looks, day to evening." },
  { slug: "tops", name: "Tops", blurb: "Blouses and statement tops." },
];

// The "Shop by Category" cards under the home page hero, in order.
export const CATEGORY_CARDS = [
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Two Piece Sets", href: "/collections/two-piece-sets" },
  { label: "Kaftans", href: "/collections/kaftans" },
  { label: "Lace Styles", href: "/collections/lace-styles" },
  { label: "Chic Separates", href: "/collections/chic-separates" },
  { label: "Jumpsuits", href: "/collections/jumpsuits" },
  { label: "Tops", href: "/collections/tops" },
  { label: "More Styles", href: "/collections/new-arrivals" },
];

const SIZES = ["0", "2", "4", "6", "8", "10", "12"];

const raw: Omit<Product, "slug" | "sizes" | "details">[] = [
  { name: "Draped Silk Gown", price: 4890, collection: "dresses", colors: ["Ivory", "Black"], description: "A floor-length gown in silk crepe, draped at the shoulder and falling into a soft train.", isNew: true },
  { name: "Floral Jacquard Midi Dress", price: 3250, collection: "dresses", colors: ["Rose", "Navy"], description: "A fitted bodice and full skirt in a floral jacquard woven in Italy.", isNew: true },
  { name: "Pleated Cocktail Dress", price: 2790, collection: "dresses", colors: ["Emerald", "Black"], description: "Knife pleats from a fitted waist, finished just below the knee." },
  { name: "Off-Shoulder Taffeta Dress", price: 3690, collection: "dresses", colors: ["Fuchsia", "Ivory"], description: "Crisp silk taffeta with a sculpted off-shoulder neckline." },
  { name: "Embroidered Tulle Gown", price: 8950, collection: "bridal", colors: ["Ivory"], description: "Hand-embroidered tulle over a structured corset, with a cathedral-length skirt.", isNew: true },
  { name: "Mikado Column Gown", price: 7200, collection: "bridal", colors: ["Ivory", "Blush"], description: "A clean column silhouette in silk mikado with a bateau neckline." },
  { name: "Lace Sleeve Gown", price: 9400, collection: "bridal", colors: ["Ivory"], description: "Chantilly lace sleeves and bodice over a soft A-line skirt." },
  { name: "Bridal Bolero", price: 1650, collection: "bridal", colors: ["Ivory"], description: "A cropped bolero in silk organza to layer over gowns." },
  { name: "Petal Drop Earrings", price: 495, collection: "accessories", colors: ["Gold", "Silver"], description: "Hand-finished petals hanging from a clip-on fitting.", isNew: true },
  { name: "Structured Top-Handle Bag", price: 1890, collection: "accessories", colors: ["Black", "Ivory", "Red"], description: "Smooth calfskin with a single top handle and detachable strap." },
  { name: "Pearl Hair Clip", price: 325, collection: "accessories", colors: ["Pearl"], description: "A gold-tone clip set with freshwater pearls." },
  { name: "Silk Evening Clutch", price: 1150, collection: "accessories", colors: ["Black", "Champagne"], description: "A slim clutch in silk satin with a jewelled clasp." },
];

export const PRODUCTS: Product[] = raw.map((p) => ({
  ...p,
  slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  sizes: p.collection === "accessories" ? ["One size"] : SIZES,
  details: [
    "Made in Italy",
    p.collection === "accessories" ? "Comes with a dust bag" : "Fully lined",
    p.collection === "accessories" ? "Wipe clean with a soft cloth" : "Dry clean only",
    "Style no. " + (1000 + p.name.length * 37),
  ],
}));

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function productsIn(slug: string) {
  if (slug === "new-arrivals") return PRODUCTS.filter((p) => p.isNew);
  return PRODUCTS.filter((p) => p.collection === slug);
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
