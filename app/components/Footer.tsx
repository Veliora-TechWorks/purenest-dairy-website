"use client";
import { motion } from "framer-motion";
import { Leaf, Instagram, Facebook, Twitter, Youtube, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

const links = {
  Company: ["About Us", "Our Farm", "Careers", "Press", "Blog"],
  Products: ["Fresh Milk", "Pure Ghee", "Paneer", "Butter", "Curd", "Flavoured Milk"],
  Support: ["FAQs", "Delivery Info", "Subscription", "Return Policy", "Contact Us"],
};

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

function AccordionLinks({ category, items }: { category: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-800 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-white font-semibold text-sm"
      >
        {category}
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="pb-4 flex flex-col gap-2.5">
          {items.map((item) => (
            <li key={item}>
              <a href="#" className="text-gray-400 text-sm hover:text-[#4CAF50] transition-colors">{item}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Top CTA Banner */}
      <div className="bg-[#4CAF50]">
        <div className="max-w-7xl mx-auto px-5 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold text-xl md:text-2xl lg:text-3xl font-playfair">
              Start Your Fresh Milk Journey Today
            </h3>
            <p className="text-green-100 text-sm mt-1">
              Join 10,000+ families enjoying farm-fresh dairy every morning.
            </p>
          </div>
          <a
            href="#delivery"
            className="flex-shrink-0 flex items-center gap-2 bg-white text-[#4CAF50] font-semibold px-6 py-3 rounded-full hover:bg-green-50 transition-all shadow-lg text-sm"
          >
            Subscribe Now <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 py-12 md:py-16">

        {/* Brand + Social */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-8 md:mb-0">
          <div className="md:hidden lg:hidden">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#4CAF50] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                Pure<span className="text-[#4CAF50]">Nest</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              Fresh From Farm to Family. 100% organic dairy delivered to your doorstep every morning.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#4CAF50] flex items-center justify-center transition-colors"
                >
                  <s.icon className="w-4 h-4 text-gray-300" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* ── MOBILE (< md): accordion links ── */}
        <div className="md:hidden">
          {Object.entries(links).map(([category, items]) => (
            <AccordionLinks key={category} category={category} items={items} />
          ))}
        </div>

        {/* ── TABLET (md–lg): 2+2 grid ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#4CAF50] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                Pure<span className="text-[#4CAF50]">Nest</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              Fresh From Farm to Family. 100% organic dairy delivered to your doorstep every morning.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#4CAF50] flex items-center justify-center transition-colors"
                >
                  <s.icon className="w-4 h-4 text-gray-300" />
                </motion.a>
              ))}
            </div>
          </div>
          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-[#4CAF50] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── DESKTOP (lg+): 5-col original ── */}
        <div className="hidden lg:grid grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#4CAF50] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                Pure<span className="text-[#4CAF50]">Nest</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Fresh From Farm to Family. We deliver 100% organic dairy products straight from our certified farms to your doorstep every morning.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#4CAF50] flex items-center justify-center transition-colors"
                >
                  <s.icon className="w-4 h-4 text-gray-300" />
                </motion.a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-[#4CAF50] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-10 md:mt-14 pt-8 md:pt-10 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-semibold text-base md:text-lg mb-1">Subscribe to our Newsletter</h4>
              <p className="text-gray-400 text-sm">Get farm updates, recipes, and exclusive offers.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#4CAF50] transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-[#4CAF50] hover:bg-[#43a047] text-white text-sm font-semibold rounded-xl transition-colors flex-shrink-0"
              >
                {subscribed ? "✓ Done!" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} PureNest Dairy. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
