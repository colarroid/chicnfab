// Change the brand here — it is used in the header, footer and page titles.
export const BRAND = {
  name: "CHIC N FAB",
  tagline: "Ready-to-wear, bridal and accessories",
  currency: "USD",
};

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: BRAND.currency,
    maximumFractionDigits: 0,
  }).format(n);
}
