"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Heart, Sparkles, MessageCircle as Twitter, Globe as Facebook, Camera as Instagram } from 'lucide-react';
import { navLinks, BRAND_NAME, BRAND_TAGLINE, BRAND_EMAIL, BRAND_PHONE } from "@/lib/data";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const footerCategories = [
  { label: "Building & STEM", href: "#shop" },
  { label: "Outdoor & Active", href: "#shop" },
  { label: "Arts & Crafts", href: "#shop" },
  { label: "Dolls & Figures", href: "#shop" },
  { label: "Puzzles & Games", href: "#shop" },
];

const footerLegal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Shipping Policy", href: "#" },
  { label: "Returns & Refunds", href: "#" },
];

export default function Footer() {
  const pathname = usePathname();

  function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function resolveHref(href: string) {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  }

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-700/60"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#FF6B6B] to-[#FF922B] flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white">{BRAND_NAME}</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              {BRAND_TAGLINE}. Safe, fun, and educational toys for every child, every age, every adventure.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: "Twitter", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Instagram, label: "Instagram", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#FF6B6B] flex items-center justify-center transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-black text-base mb-4 tracking-tight">Quick Links</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={resolveHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-[#FF6B6B] transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-black text-base mb-4 tracking-tight">Categories</h3>
            <ul className="space-y-2.5">
              {footerCategories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    href={resolveHref(cat.href)}
                    onClick={(e) => handleAnchorClick(e, cat.href)}
                    className="text-sm text-gray-400 hover:text-[#FF6B6B] transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-black text-base mb-4 tracking-tight">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#FF6B6B] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${BRAND_EMAIL}`}
                  className="text-sm text-gray-400 hover:text-[#FF6B6B] transition-colors duration-200"
                >
                  {BRAND_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#FF6B6B] mt-0.5 shrink-0" />
                <a
                  href={`tel:+18008698455`}
                  className="text-sm text-gray-400 hover:text-[#FF6B6B] transition-colors duration-200"
                >
                  {BRAND_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF6B6B] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">
                  123 Playful Lane, Fun City, CA 90210
                </span>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-2xl bg-gray-800 border border-gray-700/60">
              <p className="text-xs font-bold text-gray-300 mb-1">Store Hours</p>
              <p className="text-xs text-gray-500">Mon–Fri: 9am–6pm PST</p>
              <p className="text-xs text-gray-500">Sat–Sun: 10am–4pm PST</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 flex items-center gap-1.5">
            &copy; {new Date().getFullYear()} {BRAND_NAME}. Made with{" "}
            <Heart className="w-3 h-3 text-[#FF6B6B] fill-[#FF6B6B]" /> for little adventurers.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {footerLegal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}