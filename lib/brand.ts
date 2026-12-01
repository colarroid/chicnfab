// Change the brand here — it is used in the header, footer and page titles.
export const BRAND = {
  name: "Chic & Fab",
  tagline: "Ready-to-wear and accessories",
  currency: "USD",
};

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: BRAND.currency,
    maximumFractionDigits: 0,
  }).format(n);
}
