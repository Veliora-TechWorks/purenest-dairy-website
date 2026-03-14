"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Heart, Shield, Truck, CheckCircle2 } from "lucide-react";

const features = [
  { icon: Leaf, title: "100% Organic Milk", desc: "No hormones, no antibiotics — just pure nature." },
  { icon: Heart, title: "Healthy Grass-Fed Cows", desc: "Our cows graze freely on lush green pastures." },
  { icon: Shield, title: "Hygienic Processing", desc: "ISO-certified facilities with strict quality checks." },
  { icon: Truck, title: "Daily Fresh Delivery", desc: "Delivered to your door before sunrise every day." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">

        {/* ── MOBILE (< md): stacked ── */}
        <div className="md:hidden">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-xs uppercase tracking-widest mb-3"
          >
            Our Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl font-bold text-gray-900 leading-tight mb-4"
          >
            Rooted in Nature,
            <br />
            <span className="text-[#4CAF50]">Grown with Care.</span>
          </motion.h2>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] mb-6"
          >
            <Image
              src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80"
              alt="PureNest dairy farm"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            {/* Badge */}
            <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#4CAF50]" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Since 2010</p>
                <p className="text-xs text-gray-500">Farming with love</p>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-gray-600 leading-relaxed mb-6 text-sm"
          >
            PureNest Dairy was born from a simple belief — every family deserves the purest dairy. Our family-owned farm spans 200 acres of certified organic land where our cows live happy, healthy lives.
          </motion.p>

          {/* Mobile: checklist style */}
          <div className="flex flex-col gap-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
              >
                <div className="w-9 h-9 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <f.icon className="w-4 h-4 text-[#4CAF50]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{f.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── TABLET (md–lg): side-by-side, feature list ── */}
        <div className="hidden md:flex lg:hidden gap-10 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-2/5 flex-shrink-0"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80"
                alt="PureNest dairy farm"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-[#4CAF50]" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Since 2010</p>
                <p className="text-sm text-gray-500">Farming with love</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-[#4CAF50] font-semibold text-xs uppercase tracking-widest mb-3"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-playfair text-3xl font-bold text-gray-900 leading-tight mb-4"
            >
              Rooted in Nature,
              <br />
              <span className="text-[#4CAF50]">Grown with Care.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-gray-600 leading-relaxed mb-6 text-sm"
            >
              PureNest Dairy was born from a simple belief — every family deserves the purest dairy. Our 200-acre certified organic farm combines traditional wisdom with modern hygiene standards.
            </motion.p>

            {/* Tablet: compact list */}
            <div className="flex flex-col gap-3">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-gray-900 text-sm">{f.title}</span>
                    <span className="text-gray-500 text-xs ml-2">— {f.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── DESKTOP (lg+): original layout ── */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80"
                alt="PureNest dairy farm"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#4CAF50]" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg">Since 2010</p>
                <p className="text-sm text-gray-500">Farming with love</p>
              </div>
            </motion.div>
          </motion.div>

          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-[#4CAF50] font-semibold text-sm uppercase tracking-widest mb-3"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5"
            >
              Rooted in Nature,
              <br />
              <span className="text-[#4CAF50]">Grown with Care.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-gray-600 leading-relaxed mb-8 text-base md:text-lg"
            >
              PureNest Dairy was born from a simple belief — every family deserves the purest, most nutritious dairy. Our family-owned farm spans 200 acres of certified organic land where our cows live happy, healthy lives. We combine traditional farming wisdom with modern hygiene standards to bring you dairy that's truly pure.
            </motion.p>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(76,175,80,0.12)" }}
                  className="bg-white rounded-2xl p-5 border border-gray-100 cursor-default transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center mb-3">
                    <f.icon className="w-5 h-5 text-[#4CAF50]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
