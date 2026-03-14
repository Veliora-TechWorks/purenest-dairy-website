"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Mother of 2, Mumbai",
    review: "PureNest has completely changed our mornings! The milk is so fresh and creamy — my kids absolutely love it. I can taste the difference from store-bought milk.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Rajesh Patel",
    role: "Health Enthusiast, Pune",
    review: "As someone who's very particular about what I eat, PureNest is the only dairy brand I trust. The ghee is absolutely divine — pure, aromatic, and authentic.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Ananya Krishnan",
    role: "Chef & Food Blogger, Bangalore",
    review: "I use PureNest products in all my recipes. The paneer is incredibly soft and the butter has that perfect richness. My followers always ask what my secret ingredient is!",
    rating: 5,
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    name: "Vikram Mehta",
    role: "Fitness Trainer, Delhi",
    review: "The protein content in PureNest milk is exceptional. My clients have seen real results since switching. The subscription service is super convenient too.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
];

function TestimonialCard({ t, featured = false }: { t: typeof testimonials[0]; featured?: boolean }) {
  return (
    <div className={`bg-white rounded-3xl p-6 md:p-7 shadow-md border ${featured ? "border-[#4CAF50]/20 shadow-xl" : "border-gray-100"}`}>
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, j) => (
          <Star key={j} className="w-4 h-4 fill-[#FFC857] text-[#FFC857]" />
        ))}
      </div>
      <p className="text-gray-600 leading-relaxed mb-6 text-sm">"{t.review}"</p>
      <div className="flex items-center gap-3">
        <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
          <Image src={t.img} alt={t.name} fill className="object-cover" />
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
          <p className="text-xs text-gray-400">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible3 = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  const visible2 = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
  ];

  return (
    <section className="section-padding bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-xs md:text-sm uppercase tracking-widest mb-3"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            Loved by{" "}
            <span className="text-[#4CAF50]">10,000+ Families</span>
          </motion.h2>
        </div>

        {/* ── MOBILE (< md): single card ── */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              <TestimonialCard t={testimonials[current]} featured />
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6 px-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-[#4CAF50]" : "w-2 bg-gray-300"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── TABLET (md–lg): 2-col ── */}
        <div className="hidden md:block lg:hidden">
          <div className="grid grid-cols-2 gap-5 mb-8">
            <AnimatePresence>
              {visible2.map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={i === 0 ? "md:scale-[1.02]" : ""}
                >
                  <TestimonialCard t={t} featured={i === 0} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-[#4CAF50]" : "w-2 bg-gray-300"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── DESKTOP (lg+): 3-col original ── */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-3 gap-6 mb-10">
            <AnimatePresence>
              {visible3.map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={i === 1 ? "scale-105" : ""}
                >
                  <TestimonialCard t={t} featured={i === 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-[#4CAF50]" : "w-2 bg-gray-300"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#4CAF50] hover:border-[#4CAF50] hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
