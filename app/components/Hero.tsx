"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: "100%", label: "Organic" },
  { value: "10K+", label: "Families" },
  { value: "5★", label: "Rated" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background — full on mobile, left-half on tablet+ */}
      <div className="absolute inset-0 z-0 md:w-3/5 lg:hidden">
        <Image
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80"
          alt="Dairy farm"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Desktop background */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80"
          alt="Dairy farm"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* ── TABLET LAYOUT (md–lg): split — content left, image right ── */}
      <div className="hidden md:flex lg:hidden relative z-10 w-full min-h-screen">
        {/* Left content panel */}
        <div className="w-3/5 flex flex-col justify-center px-10 py-24 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#4CAF50]/20 backdrop-blur-sm border border-[#4CAF50]/40 text-[#a5d6a7] text-xs font-medium px-4 py-2 rounded-full mb-5 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            100% Organic & Farm Fresh
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-playfair text-4xl font-bold leading-tight mb-5"
          >
            Pure Organic Milk
            <br />
            <span className="text-[#FFC857]">Delivered Fresh</span>
            <br />
            Every Morning.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/80 text-sm leading-relaxed mb-8 max-w-sm"
          >
            From our lush green farms to your family's table — experience the purest dairy crafted with love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col gap-3 mb-10"
          >
            <a
              href="#delivery"
              className="group flex items-center justify-center gap-2 bg-[#4CAF50] hover:bg-[#43a047] text-white font-semibold px-6 py-3.5 rounded-full transition-all shadow-xl hover:shadow-green-500/30 text-sm w-fit"
            >
              Start Your Subscription
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#products"
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full transition-all text-sm w-fit"
            >
              <Play className="w-4 h-4 fill-white" />
              Explore Products
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-[#FFC857]">{s.value}</p>
                <p className="text-xs text-white/70 mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right image panel */}
        <div className="w-2/5 relative">
          <Image
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80"
            alt="Dairy farm"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/30" />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-xl text-center"
          >
            <div className="flex gap-0.5 justify-center mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#FFC857] text-[#FFC857]" />
              ))}
            </div>
            <p className="font-bold text-gray-900 text-sm">Trusted by</p>
            <p className="text-[#4CAF50] font-semibold text-xs">10,000+ Families</p>
          </motion.div>
        </div>
      </div>

      {/* ── MOBILE LAYOUT (< md): centered ── */}
      <div className="md:hidden relative z-10 w-full px-5 py-32 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#4CAF50]/20 backdrop-blur-sm border border-[#4CAF50]/40 text-[#a5d6a7] text-xs font-medium px-4 py-2 rounded-full mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
          100% Organic & Farm Fresh
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-playfair text-4xl font-bold leading-tight mb-5"
        >
          Pure Organic Milk
          <br />
          <span className="text-[#FFC857]">Delivered Fresh</span>
          <br />
          Every Morning.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/80 text-sm leading-relaxed mb-8 max-w-xs mx-auto"
        >
          From our lush green farms to your family's table — pure dairy crafted with love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col gap-3 items-center mb-10"
        >
          <a
            href="#delivery"
            className="group flex items-center gap-2 bg-[#4CAF50] hover:bg-[#43a047] text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-xl text-sm w-full max-w-xs justify-center"
          >
            Start Your Subscription
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#products"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-7 py-3.5 rounded-full transition-all text-sm w-full max-w-xs justify-center"
          >
            <Play className="w-4 h-4 fill-white" />
            Explore Products
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 max-w-xs mx-auto"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-2xl py-3 px-2">
              <p className="text-xl font-bold text-[#FFC857]">{s.value}</p>
              <p className="text-xs text-white/70 mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── DESKTOP LAYOUT (lg+): original centered ── */}
      <div className="hidden lg:block relative z-10 w-full">
        <div className="max-w-5xl mx-auto px-5 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#4CAF50]/20 backdrop-blur-sm border border-[#4CAF50]/40 text-[#a5d6a7] text-sm font-medium px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            100% Organic & Farm Fresh
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-playfair text-6xl xl:text-7xl font-bold leading-tight mb-6"
          >
            Pure Organic Milk
            <br />
            <span className="text-[#FFC857]">Delivered Fresh</span>
            <br />
            Every Morning.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From our lush green farms to your family's table — experience the purest, most natural dairy products crafted with love and care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex items-center justify-center gap-4"
          >
            <a
              href="#delivery"
              className="group flex items-center gap-2 bg-[#4CAF50] hover:bg-[#43a047] text-white font-semibold px-8 py-4 rounded-full transition-all shadow-xl hover:shadow-green-500/30 hover:-translate-y-1"
            >
              Start Your Subscription
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#products"
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              Explore Products
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold text-[#FFC857]">{s.value}</p>
                <p className="text-sm text-white/70 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Curved divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="#FAFAFA" />
        </svg>
      </div>
    </section>
  );
}
