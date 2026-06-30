"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Star, ShoppingCart, Heart, ArrowRight, Check, Truck, Shield, RefreshCw, Sparkles, ChevronRight, Gift, Award, Smile } from 'lucide-react';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  BRAND_EMAIL,
  BRAND_PHONE,
  ACCENT,
  ageGroups,
  categories,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
  bounceIn,
} from "@/lib/motion";

// ─── Inline mock data ─────────────────────────────────────────────────────────

const featuredProducts = [
  {
    id: "p1",
    name: "Rainbow Stacking Rings",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://www.plantoys.com/cdn/shop/files/5124_-_Main_-_sq.jpg?v=1754375099",
    category: "Building & STEM",
    ageGroup: "0-2",
    rating: 4.9,
    reviewCount: 312,
    badge: "Bestseller",
    description: "Soft, chewable rings in 7 vibrant colors that help babies develop fine motor skills and color recognition.",
    inStock: true,
  },
  {
    id: "p2",
    name: "Magnetic Tile Builder Set",
    price: 49.99,
    originalPrice: 64.99,
    image: "https://m.media-amazon.com/images/I/71Yrg+8vlsL.jpg",
    category: "Building & STEM",
    ageGroup: "3-5",
    rating: 4.8,
    reviewCount: 528,
    badge: "New",
    description: "64-piece magnetic tiles that snap together to build castles, rockets, and anything a child can imagine.",
    inStock: true,
  },
  {
    id: "p3",
    name: "Watercolor Art Studio",
    price: 32.99,
    image: "https://www.watercolorlearningcenter.com/uploads/2/4/8/5/24852303/7516366_orig.jpg",
    category: "Arts & Crafts",
    ageGroup: "6-8",
    rating: 4.7,
    reviewCount: 194,
    badge: "Popular",
    description: "Professional-grade watercolors, brushes, and canvas pads in a portable carry case for young artists.",
    inStock: true,
  },
  {
    id: "p4",
    name: "Rocket Science Kit",
    price: 59.99,
    originalPrice: 74.99,
    image: "https://cdn11.bigcommerce.com/s-9saznil5k4/images/stencil/1280x1280/products/10258/28358/10000299__83188.1764960715.jpg?c=1",
    category: "Building & STEM",
    ageGroup: "9-12",
    rating: 4.9,
    reviewCount: 276,
    badge: "Award Winner",
    description: "Build and launch real model rockets with this STEM-certified kit. Includes 3 rocket designs and launch pad.",
    inStock: true,
  },
  {
    id: "p5",
    name: "Cozy Bear Plush",
    price: 19.99,
    image: "https://m.media-amazon.com/images/I/61425-IhFcL._AC_UF894,1000_QL80_.jpg",
    category: "Plush & Stuffed",
    ageGroup: "0-2",
    rating: 4.8,
    reviewCount: 441,
    badge: undefined,
    description: "Ultra-soft, hypoallergenic teddy bear with embroidered eyes. Machine washable and perfectly huggable.",
    inStock: true,
  },
  {
    id: "p6",
    name: "Wooden Train Set",
    price: 44.99,
    originalPrice: 54.99,
    image: "https://www.melissaanddoug.com/cdn/shop/files/00dd8174149ae9474f1247446d9ea63a7c88591b.jpg?v=1720547556&width=750",
    category: "Vehicles & Trains",
    ageGroup: "3-5",
    rating: 4.7,
    reviewCount: 389,
    badge: "Classic",
    description: "50-piece wooden train set with bridges, tunnels, and a steam engine. Expands with any major brand.",
    inStock: true,
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Sarah M.",
    location: "Austin, TX",
    avatar: "https://mormonartist.net/images/interviews/sarah-m-eden/sarah-m-eden-01.jpg",
    rating: 5,
    text: "My 4-year-old hasn't put down the magnetic tiles since they arrived. The quality is incredible and I love that they're safe for little hands.",
    product: "Magnetic Tile Builder Set",
  },
  {
    id: "t2",
    name: "James K.",
    location: "Portland, OR",
    avatar: "https://www.cultclassicmag.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fcultclassic%2FZtsdkxoQrfVKlzDS_0025_22.jpg%3Fauto%3Dformat%2Ccompress&w=3840&q=75",
    rating: 5,
    text: "ToyVille is our go-to for every birthday and holiday. Fast shipping, beautiful packaging, and toys that actually last.",
    product: "Rocket Science Kit",
  },
  {
    id: "t3",
    name: "Priya L.",
    location: "Chicago, IL",
    avatar: "https://media.licdn.com/dms/image/v2/C5103AQERrtj7Jl7_Ng/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1516971376224?e=2147483647&v=beta&t=fR8TxIH8oaMAK1kQPRSQkRNLoNiqVUk0VGy7sgpRWBU",
    rating: 5,
    text: "The art studio kit sparked a whole new passion in my daughter. She's been painting every single day for three weeks straight.",
    product: "Watercolor Art Studio",
  },
];

const valueProps = [
  {
    icon: Shield,
    title: "Safety Certified",
    description: "Every toy meets or exceeds ASTM and EN71 safety standards. Tested by independent labs before it reaches your door.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Truck,
    title: "Free Shipping Over $35",
    description: "Fast, free delivery on all orders above $35. Most orders arrive within 2-3 business days.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Not the right fit? Return any unused toy within 30 days for a full refund, no questions asked.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Gift,
    title: "Gift Wrapping",
    description: "Add a personal message and beautiful gift wrap at checkout. Perfect for birthdays, holidays, and surprises.",
    color: "bg-orange-50 text-orange-600",
  },
];

const stats = [
  { value: "50K+", label: "Happy Kids" },
  { value: "1,200+", label: "Toys in Stock" },
  { value: "4.9★", label: "Average Rating" },
  { value: "98%", label: "Would Recommend" },
];

const categoryCards = [
  {
    name: "Building & STEM",
    emoji: "🧱",
    description: "Spark curiosity and problem-solving",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    count: "240+ toys",
  },
  {
    name: "Arts & Crafts",
    emoji: "🎨",
    description: "Unleash creativity and self-expression",
    color: "from-pink-400 to-rose-500",
    bg: "bg-pink-50",
    count: "180+ toys",
  },
  {
    name: "Outdoor & Active",
    emoji: "⚽",
    description: "Get moving, get adventuring",
    color: "from-green-400 to-emerald-600",
    bg: "bg-green-50",
    count: "150+ toys",
  },
  {
    name: "Puzzles & Games",
    emoji: "🧩",
    description: "Challenge the mind, bond the family",
    color: "from-yellow-400 to-amber-500",
    bg: "bg-yellow-50",
    count: "200+ toys",
  },
  {
    name: "Dolls & Figures",
    emoji: "🪆",
    description: "Imaginative play and storytelling",
    color: "from-purple-400 to-violet-600",
    bg: "bg-purple-50",
    count: "130+ toys",
  },
  {
    name: "Vehicles & Trains",
    emoji: "🚂",
    description: "Zoom, race, and explore",
    color: "from-orange-400 to-red-500",
    bg: "bg-orange-50",
    count: "120+ toys",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500 font-medium">({count})</span>
    </div>
  );
}

function ProductCard({ product, index }: { product: typeof featuredProducts[0]; index: number }) {
  const [wished, setWished] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.1)] border border-black/5 flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#FF6B6B] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-10 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setWished((w) => !w)}
          aria-label="Wishlist"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm border border-black/5 hover:bg-red-50 transition-colors duration-200"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              wished ? "fill-[#FF6B6B] text-[#FF6B6B]" : "text-gray-400"
            }`}
          />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold text-[#FF6B6B] uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 bg-[#FF6B6B] hover:bg-[#e85555] text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors duration-200 shadow-sm"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeAge, setActiveAge] = useState("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts =
    activeAge === "all"
      ? featuredProducts
      : featuredProducts.filter((p) => p.ageGroup === activeAge);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-orange-50 via-rose-50 to-pink-50 overflow-hidden pt-16"
      >
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-[#FF6B6B]/10 blur-3xl" />
          <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-amber-300/15 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-pink-200/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="text-center lg:text-left"
            >
              <motion.div variants={bounceIn} className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#FF6B6B]/20 text-[#FF6B6B] text-sm font-bold px-4 py-2 rounded-full shadow-sm mb-6">
                <Sparkles className="w-4 h-4" />
                Over 1,200 toys for every age
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-gray-900 leading-[1.05] text-balance mb-6"
              >
                Where Play
                <br />
                <span className="text-[#FF6B6B]">Comes Alive</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 text-pretty"
              >
                Safe, joyful, and educational toys handpicked by child development experts. From first rattles to rocket kits, find the perfect toy for every milestone.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <motion.a
                  href="#shop"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 bg-[#FF6B6B] hover:bg-[#e85555] text-white font-bold text-base px-7 py-3.5 rounded-2xl shadow-[0_4px_20px_rgba(255,107,107,0.4)] transition-all duration-200"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-bold text-base px-7 py-3.5 rounded-2xl border border-black/10 shadow-sm transition-all duration-200"
                >
                  Browse Categories
                </motion.a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center gap-4 justify-center lg:justify-start mt-8"
              >
                {["Safety Certified", "Free Returns", "50K+ Happy Kids"].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                    <Check className="w-4 h-4 text-green-500" />
                    {badge}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Hero image grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:grid grid-cols-2 gap-4"
            >
              <motion.div variants={scaleIn} className="col-span-2 rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-white/60 aspect-[16/9]">
                <img
                  src="https://media.istockphoto.com/id/1359811855/photo/cute-little-boy-playing-with-colorful-toys-on-floor-at-home-space-for-text.jpg?s=612x612&w=0&k=20&c=Vl2gYKYKeSay_TRwiGFJc2sId2Z370GVs_epZpJfFOM="
                  alt="Kids playing with colorful toys"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div variants={scaleIn} className="rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/60 aspect-square">
                <img
                  src="http://www.kidkraft.com/cdn/shop/articles/26E68E61-FD2E-44EE-ADA6-0696F294B752.jpg?v=1741277456"
                  alt="Child building with blocks"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div variants={scaleIn} className="rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/60 aspect-square">
                <img
                  src="https://thumbs.dreamstime.com/b/birthday-cute-girl-doing-birthday-craft-extensive-series-young-girls-colorful-party-46243706.jpg"
                  alt="Girl painting and doing arts and crafts"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ delay: 0.8, duration: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-black/5 px-4 py-3 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl">
                  🏆
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Award Winning</p>
                  <p className="text-xs text-gray-500">Toy Store 2024</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────────────── */}
      <section className="bg-[#FF6B6B] py-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={scaleIn} className="text-white">
              <p className="text-3xl md:text-4xl font-black tracking-tight">{stat.value}</p>
              <p className="text-sm font-semibold text-white/80 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      <section id="categories" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
              Browse by Type
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance">
              Every Kind of Play
            </motion.h2>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-500 text-lg max-w-xl mx-auto text-pretty">
              From hands-on STEM experiments to imaginative storytelling, we carry toys for every type of curious mind.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            {categoryCards.map((cat, i) => (
              <motion.a
                key={cat.name}
                href="#shop"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`group relative ${cat.bg} rounded-2xl p-6 border border-black/5 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_20px_-6px_rgba(0,0,0,0.08)] cursor-pointer overflow-hidden`}
              >
                <div className="text-4xl mb-3">{cat.emoji}</div>
                <h3 className="font-black text-gray-900 text-base leading-tight mb-1">{cat.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">{cat.description}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B6B]">
                  {cat.count}
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SHOP / FEATURED PRODUCTS ─────────────────────────────────────── */}
      <section id="shop" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div>
              <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
                Handpicked for You
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance">
                Featured Toys
              </motion.h2>
            </div>
            <motion.a
              variants={fadeInUp}
              href="#shop"
              className="inline-flex items-center gap-2 text-[#FF6B6B] font-bold text-sm hover:gap-3 transition-all duration-200 shrink-0"
            >
              View all toys
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Age filter */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-8"
          >
            <button
              onClick={() => setActiveAge("all")}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                activeAge === "all"
                  ? "bg-[#FF6B6B] text-white shadow-sm"
                  : "bg-white text-gray-600 border border-black/10 hover:border-[#FF6B6B]/40 hover:text-[#FF6B6B]"
              }`}
            >
              All Ages
            </button>
            {ageGroups.map((ag) => (
              <button
                key={ag.value}
                onClick={() => setActiveAge(ag.value)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                  activeAge === ag.value
                    ? "bg-[#FF6B6B] text-white shadow-sm"
                    : "bg-white text-gray-600 border border-black/10 hover:border-[#FF6B6B]/40 hover:text-[#FF6B6B]"
                }`}
              >
                {ag.emoji} {ag.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(filteredProducts.length > 0 ? filteredProducts : featuredProducts).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BESTSELLERS BANNER ───────────────────────────────────────────── */}
      <section id="bestsellers" className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image side */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.12)] border border-black/5 aspect-[4/3]">
                <img
                  src="https://www.shutterstock.com/image-vector/happy-children-playing-toys-on-260nw-2413701491.jpg"
                  alt="Happy child playing with toys on the floor"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating review card */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -right-4 bottom-8 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-black/5 p-4 max-w-[200px]"
              >
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  "Best toy store we've found. Our kids are obsessed!"
                </p>
                <p className="text-xs text-gray-400 mt-1.5 font-semibold">— Emily R.</p>
              </motion.div>
            </motion.div>

            {/* Copy side */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
                Why Parents Love Us
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance mb-6">
                Toys That Grow With Your Child
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-500 text-lg leading-relaxed mb-8 text-pretty">
                We partner with child development specialists to curate toys that don't just entertain. They build skills, spark imagination, and create memories that last a lifetime.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-4 mb-8">
                {[
                  { icon: Award, text: "Curated by child development experts" },
                  { icon: Shield, text: "All toys pass rigorous safety testing" },
                  { icon: Smile, text: "Age-appropriate for every developmental stage" },
                  { icon: Gift, text: "Beautiful gift packaging included free" },
                ].map(({ icon: Icon, text }) => (
                  <motion.li key={text} variants={fadeInUp} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FF6B6B]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#FF6B6B]" />
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{text}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.a
                variants={fadeInUp}
                href="#shop"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#FF6B6B] hover:bg-[#e85555] text-white font-bold text-base px-7 py-3.5 rounded-2xl shadow-[0_4px_20px_rgba(255,107,107,0.35)] transition-all duration-200"
              >
                Shop Bestsellers
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUE PROPS ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
              The ToyVille Promise
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance">
              Shopping Made Simple
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {valueProps.map((vp, i) => (
              <motion.div
                key={vp.title}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_20px_-6px_rgba(0,0,0,0.08)]"
              >
                <div className={`w-12 h-12 rounded-2xl ${vp.color} flex items-center justify-center mb-4`}>
                  <vp.icon className="w-6 h-6" />
                </div>
                <h3 className="font-black text-gray-900 text-base mb-2">{vp.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{vp.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
              Real Families, Real Joy
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance">
              Parents Are Talking
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-gray-50 rounded-2xl p-6 border border-black/5 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_20px_-6px_rgba(0,0,0,0.08)] flex flex-col"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-5">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                  <span className="ml-auto text-xs text-[#FF6B6B] font-semibold bg-[#FF6B6B]/8 px-2.5 py-1 rounded-full">
                    {t.product}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 md:py-28 bg-gradient-to-br from-orange-50 via-rose-50 to-pink-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
                Our Story
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 text-balance mb-6">
                Born From a Love of Play
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-600 text-lg leading-relaxed mb-4 text-pretty">
                ToyVille was founded in 2018 by two parents who were tired of cheap, unsafe toys that broke after a week. We set out to build a toy store that parents could trust completely.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-gray-500 text-base leading-relaxed mb-8 text-pretty">
                Today, every toy in our catalog is personally reviewed by our team of educators and child development specialists. We test for safety, durability, and most importantly, genuine fun. If we wouldn't give it to our own kids, it doesn't make the cut.
              </motion.p>
              <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
                {[
                  { value: "2018", label: "Founded" },
                  { value: "50K+", label: "Families Served" },
                  { value: "1,200+", label: "Curated Toys" },
                  { value: "4.9/5", label: "Customer Rating" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    variants={scaleIn}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/60 shadow-sm text-center"
                  >
                    <p className="text-2xl font-black text-[#FF6B6B]">{item.value}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-1">{item.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.12)] border border-white/60 aspect-[3/4]">
                <img
                  src="https://toystoreguide.com/wp-content/uploads/2024/10/toyman-x-simpsons-toy-store-guide.jpg"
                  alt="ToyVille team in the toy store"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
                className="absolute -top-4 -left-4 bg-[#FF6B6B] text-white rounded-2xl shadow-lg px-4 py-3 text-center"
              >
                <p className="text-2xl font-black">6+</p>
                <p className="text-xs font-bold opacity-90">Years of Joy</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CONTACT / NEWSLETTER ─────────────────────────────────────────── */}
      <section id="contact" className="py-20 md:py-28 bg-gray-900 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FF6B6B]/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Newsletter */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p variants={fadeInUp} className="text-sm font-bold text-[#FF6B6B] uppercase tracking-widest mb-3">
                Stay in the Loop
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black tracking-tight text-white text-balance mb-4">
                Get 10% Off Your First Order
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-400 text-lg leading-relaxed mb-8 text-pretty">
                Join 30,000+ parents who get early access to new arrivals, exclusive deals, and expert play tips delivered to their inbox.
              </motion.p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-green-500/15 border border-green-500/30 rounded-2xl px-5 py-4"
                >
                  <Check className="w-5 h-5 text-green-400 shrink-0" />
                  <p className="text-green-300 font-semibold text-sm">
                    You're in! Check your inbox for your 10% discount code.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  variants={fadeInUp}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 bg-white/10 border border-white/15 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B6B]/50 focus:border-[#FF6B6B]/50 transition-all duration-200"
                  />
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="bg-[#FF6B6B] hover:bg-[#e85555] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors duration-200 shadow-[0_4px_16px_rgba(255,107,107,0.35)] shrink-0"
                  >
                    Subscribe
                  </motion.button>
                </motion.form>
              )}

              <motion.p variants={fadeInUp} className="text-xs text-gray-600 mt-3">
                No spam, ever. Unsubscribe at any time.
              </motion.p>
            </motion.div>

            {/* Contact info */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:pt-16"
            >
              <motion.h3 variants={fadeInUp} className="text-2xl font-black text-white mb-6">
                Get in Touch
              </motion.h3>
              <motion.div variants={staggerContainer} className="space-y-4">
                {[
                  {
                    label: "Email Us",
                    value: BRAND_EMAIL,
                    sub: "We reply within 24 hours",
                    emoji: "✉️",
                  },
                  {
                    label: "Call Us",
                    value: BRAND_PHONE,
                    sub: "Mon–Fri, 9am–6pm EST",
                    emoji: "📞",
                  },
                  {
                    label: "Visit Us",
                    value: "123 Toy Lane, San Francisco, CA",
                    sub: "Open 7 days a week",
                    emoji: "📍",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    variants={fadeInUp}
                    className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-4"
                  >
                    <span className="text-2xl shrink-0">{item.emoji}</span>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-white font-semibold text-sm">{item.value}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}