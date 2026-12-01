// The main menu. Each top item opens a panel of grouped links.
// Edit labels and links here; collection pages live at /collections/<slug>.

export type NavGroup = { title: string; links: { label: string; href: string }[] };
export type NavItem = { label: string; href: string; groups: NavGroup[] };

export const NAV: NavItem[] = [
  {
    label: "New Arrivals",
    href: "/collections/new-arrivals",
    groups: [
      { title: "Featured", links: [
        { label: "New In", href: "/collections/new-arrivals" },
        { label: "Bestsellers", href: "/collections/new-arrivals" },
        { label: "Resort 2027", href: "/collections/new-arrivals" },
      ] },
    ],
  },
  {
    label: "Ready-to-Wear",
    href: "/collections/dresses",
    groups: [
      { title: "Featured", links: [
        { label: "New In", href: "/collections/new-arrivals" },
        { label: "Bestsellers", href: "/collections/dresses" },
      ] },
      { title: "Categories", links: [
        { label: "Dresses", href: "/collections/dresses" },
        { label: "Gowns", href: "/collections/dresses" },
        { label: "Tops & Knits", href: "/collections/dresses" },
        { label: "Skirts & Trousers", href: "/collections/dresses" },
        { label: "Jackets & Coats", href: "/collections/dresses" },
        { label: "View All", href: "/collections/dresses" },
      ] },
      { title: "Edits", links: [
        { label: "Evening Shop", href: "/collections/dresses" },
        { label: "Day Shop", href: "/collections/dresses" },
      ] },
    ],
  },
  {
    label: "Bridal",
    href: "/collections/bridal",
    groups: [
      { title: "Categories", links: [
        { label: "Bridal Gowns", href: "/collections/bridal" },
        { label: "Reception", href: "/collections/bridal" },
        { label: "Bridal Accessories", href: "/collections/bridal" },
        { label: "View All", href: "/collections/bridal" },
      ] },
      { title: "Services", links: [
        { label: "Book a Fitting", href: "#" },
      ] },
    ],
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
    groups: [
      { title: "Categories", links: [
        { label: "Bags", href: "/collections/accessories" },
        { label: "Earrings", href: "/collections/accessories" },
        { label: "Hair", href: "/collections/accessories" },
        { label: "View All", href: "/collections/accessories" },
      ] },
    ],
  },
  {
    label: "Discover",
    href: "#",
    groups: [
      { title: "The House", links: [
        { label: "Our Story", href: "#" },
        { label: "Lookbooks", href: "#" },
        { label: "Book an Appointment", href: "#" },
      ] },
    ],
  },
];
