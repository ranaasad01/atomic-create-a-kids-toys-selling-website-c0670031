export type NavLink = {
  label: string;
  href: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  ageGroup: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  description: string;
  inStock: boolean;
};

export type CartItem = Product & {
  quantity: number;
};

// ─── Brand Constants ──────────────────────────────────────────────────────────
export const BRAND_NAME = "ToyVille";
export const BRAND_TAGLINE = "Where Play Comes Alive";
export const BRAND_EMAIL = "hello@toyville.com";
export const BRAND_PHONE = "+1 (800) TOY-VILL";

// ─── Accent / palette tokens (used in JS contexts) ───────────────────────────
export const ACCENT = "#FF6B6B";

// ─── Navigation (single source of truth) ─────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "#shop" },
  { label: "Categories", href: "#categories" },
  { label: "Bestsellers", href: "#bestsellers" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = { label: "View Cart", href: "#cart" };

// ─── Age Groups ───────────────────────────────────────────────────────────────
export const ageGroups = [
  { label: "0–2 yrs", value: "0-2", emoji: "🍼", color: "bg-pink-100 text-pink-700" },
  { label: "3–5 yrs", value: "3-5", emoji: "🎨", color: "bg-yellow-100 text-yellow-700" },
  { label: "6–8 yrs", value: "6-8", emoji: "🚀", color: "bg-blue-100 text-blue-700" },
  { label: "9–12 yrs", value: "9-12", emoji: "🧩", color: "bg-green-100 text-green-700" },
];

// ─── Categories ───────────────────────────────────────────────────────────────
export const categories = [
  "All",
  "Building & STEM",
  "Outdoor & Active",
  "Arts & Crafts",
  "Dolls & Figures",
  "Vehicles & Trains",
  "Puzzles & Games",
  "Plush & Stuffed",
];