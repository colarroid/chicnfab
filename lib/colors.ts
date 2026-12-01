// Swatch colour for each colour name used on products.
// Add a line here when you add a product in a new colour.
export const SWATCH: Record<string, string> = {
  Ivory: "#f3ede0",
  Black: "#111111",
  Rose: "#d9a1a8",
  Navy: "#1f2a44",
  Emerald: "#1f6b4f",
  Fuchsia: "#c2186b",
  Blush: "#ecc9c3",
  Gold: "#c9a54c",
  Silver: "#c0c2c4",
  Red: "#b3202c",
  Pearl: "#ede8df",
  Champagne: "#e6d3b3",
};

export function swatchColor(name: string) {
  return SWATCH[name] ?? "#cccccc";
}
