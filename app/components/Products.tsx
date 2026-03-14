"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingCart, ArrowRight } from "lucide-react";

const products = [
  {
    name: "Fresh Milk",
    desc: "Farm-fresh whole milk, rich in calcium and vitamins.",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80",
    tag: "Bestseller",
    tagColor: "bg-[#4CAF50]",
  },
  {
    name: "Pure Ghee",
    desc: "Slow-churned clarified butter with a rich golden aroma.",
    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80",
    tag: "Premium",
    tagColor: "bg-[#FFC857] text-gray-900",
  },
  {
    name: "Fresh Paneer",
    desc: "Soft, creamy cottage cheese made fresh daily.",
    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80",
    tag: "Daily Fresh",
    tagColor: "bg-[#4DA8DA]",
  },
  {
    name: "Butter",
    desc: "Creamy, unsalted butter from grass-fed cows.",
    img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&q=80",
    tag: "Organic",
    tagColor: "bg-[#4CAF50]",
  },
  {
    name: "Curd",
    desc: "Thick, probiotic-rich curd set in traditional clay pots.",
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
    tag: "Probiotic",
    tagColor: "bg-[#4DA8DA]",
  },
  {
    name: "Flavoured Milk",
    desc: "Delicious chocolate, strawberry & mango milk shakes.",
    img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80",
    tag: "Kids Fav",
    tagColor: "bg-[#FFC857] text-gray-900",
  },
];

const SectionHeader = () => (
  <div className="text-center mb-10 md:mb-14">
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="inline-block text-[#4CAF50] font-semibold text-xs md:text-sm uppercase tracking-widest mb-3"
    >
      Our Products
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
    >
      Nature's Best,{" "}
      <span className="text-[#4CAF50]">Delivered Daily</span>
    </motion.h2>
    <motion.p
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.6 }}
      className="text-gray-500 mt-4 max-w-xl mx-auto text-sm md:text-base"
    >
      Every product is crafted from the finest organic ingredients, tested for quality, and delivered fresh to your home.
    </motion.p>
  </div>
);

export default function Products() {
  return (
    <section id="products" className="section-padding bg-[#FFF6E8]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader />

        {/* ── MOBILE (< md): horizontal scroll cards ── */}
        <div className="md:hidden flex flex-col gap-4">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm flex h-28"
            >
              {/* Image */}
              <div className="relative w-28 flex-shrink-0">
                <Image src={p.img} alt={p.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                <span className={`absolute top-2 left-2 ${p.tagColor} text-white text-[10px] font-semibold px-2 py-0.5 rounded-full`}>
                  {p.tag}
                </span>
              </div>
              {/* Content */}
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{p.name}</h3>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed line-clamp-2">{p.desc}</p>
                </div>
                <button className="flex items-center gap-1.5 text-[#4CAF50] text-xs font-semibold mt-1">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Order Now
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── TABLET (md–lg): 2-col with image top, content bottom ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex"
            >
              {/* Image left */}
              <div className="relative w-36 flex-shrink-0">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                <span className={`absolute top-3 left-3 ${p.tagColor} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
                  {p.tag}
                </span>
              </div>
              {/* Content right */}
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{p.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
                <button className="mt-4 flex items-center gap-2 bg-[#4CAF50]/10 hover:bg-[#4CAF50] text-[#4CAF50] hover:text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 w-fit">
                  <ShoppingCart className="w-4 h-4" />
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── DESKTOP (lg+): 3-col grid ── */}
        <div className="hidden lg:grid grid-cols-3 gap-7">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <span className={`absolute top-4 left-4 ${p.tagColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{p.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>
                <button className="flex items-center gap-2 bg-[#4CAF50]/10 hover:bg-[#4CAF50] text-[#4CAF50] hover:text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300">
                  <ShoppingCart className="w-4 h-4" />
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
