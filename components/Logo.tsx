import { BRAND } from "@/lib/brand";

// The Chic & Fab script logo (public/logo.png), drawn in the surrounding
// text colour so it turns white over the hero and dark menus.
export default function Logo({ className = "" }: { className?: string }) {
  return <span className={`logo ${className}`} role="img" aria-label={BRAND.name} />;
}
