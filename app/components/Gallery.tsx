"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80", alt: "Cows on green farm", tabletSpan: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&q=80", alt: "Dairy farm", tabletSpan: "" },
  { src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80", alt: "Fresh milk", tabletSpan: "" },
  { src: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&q=80", alt: "Butter product", tabletSpan: "" },
  { src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80", alt: "Curd in clay pot", tabletSpan: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80", alt: "Flavoured milk", tabletSpan: "" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-[#FFF6E8]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-xs md:text-sm uppercase tracking-widest mb-3"
          >
            Farm Gallery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            Life at{" "}
            <span className="text-[#4CAF50]">PureNest Farm</span>
          </motion.h2>
        </div>

        {/* ── MOBILE (< md): 2-col uniform grid ── */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? "col-span-2 h-48" : "h-36"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xs font-medium bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── TABLET (md–lg): 3-col masonry ── */}
        <div
          className="hidden md:grid lg:hidden grid-cols-3 gap-4"
          style={{ gridTemplateRows: "repeat(3, 180px)" }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.tabletSpan}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300" />
              <div className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── DESKTOP (lg+): original masonry ── */}
        <div
          className="hidden lg:grid grid-cols-3 gap-4"
          style={{ gridTemplateRows: "repeat(3, 200px)" }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.tabletSpan}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-sm font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
