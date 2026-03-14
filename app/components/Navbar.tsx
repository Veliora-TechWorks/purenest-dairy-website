"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on resize to tablet+
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#4CAF50] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span
              className={`font-bold text-xl ${scrolled ? "text-[#1a1a1a]" : "text-white"}`}
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Pure<span className="text-[#4CAF50]">Nest</span>
            </span>
          </a>

          {/* Tablet: pill nav (md only) */}
          <div className="hidden md:flex lg:hidden items-center gap-1 overflow-x-auto scrollbar-hide flex-1 mx-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all ${
                  scrolled
                    ? "text-gray-600 hover:bg-[#4CAF50]/10 hover:text-[#4CAF50]"
                    : "text-white/90 hover:bg-white/15"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`text-sm font-medium transition-colors relative group hover:text-[#4CAF50] ${
                    scrolled ? "text-gray-700" : "text-white"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#4CAF50] group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA — tablet + desktop */}
          <a
            href="#delivery"
            className="hidden md:inline-flex items-center gap-2 bg-[#4CAF50] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#43a047] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex-shrink-0"
          >
            Subscribe
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile: Bottom Sheet Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            />
            {/* Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl md:hidden"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-gray-200" />
              </div>

              <div className="px-6 pb-8 pt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">
                  Navigation
                </p>
                <ul className="grid grid-cols-2 gap-3 mb-6">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 bg-gray-50 hover:bg-[#4CAF50]/10 hover:text-[#4CAF50] text-gray-700 font-medium text-sm px-4 py-3 rounded-2xl transition-all"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="#delivery"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#4CAF50] text-white font-semibold text-sm px-6 py-4 rounded-2xl w-full hover:bg-[#43a047] transition-all shadow-lg"
                >
                  Subscribe Now
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
