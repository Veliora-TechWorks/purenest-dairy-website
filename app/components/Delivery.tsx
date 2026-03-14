"use client";
import { motion } from "framer-motion";
import { Truck, Clock, ShieldCheck, Leaf, Milk, FlameKindling, ChefHat, Sandwich, Coffee, Droplets } from "lucide-react";

const pricing = [
  { name: "Fresh Milk", unit: "500ml", price: "₹30", icon: Milk, color: "bg-blue-50 text-blue-500" },
  { name: "Fresh Milk", unit: "1 Litre", price: "₹55", icon: Milk, color: "bg-blue-50 text-blue-500" },
  { name: "Pure Ghee", unit: "250g", price: "₹180", icon: FlameKindling, color: "bg-amber-50 text-amber-500" },
  { name: "Pure Ghee", unit: "500g", price: "₹340", icon: FlameKindling, color: "bg-amber-50 text-amber-500" },
  { name: "Fresh Paneer", unit: "200g", price: "₹90", icon: ChefHat, color: "bg-orange-50 text-orange-500" },
  { name: "Butter", unit: "100g", price: "₹65", icon: Sandwich, color: "bg-yellow-50 text-yellow-600" },
  { name: "Curd", unit: "400g", price: "₹45", icon: Coffee, color: "bg-rose-50 text-rose-500" },
  { name: "Flavoured Milk", unit: "200ml", price: "₹35", icon: Droplets, color: "bg-purple-50 text-purple-500" },
];

const services = [
  { icon: Truck, title: "Free Home Delivery", desc: "Fresh to your doorstep every morning before 7 AM.", bg: "bg-green-50", iconBg: "bg-[#4CAF50]" },
  { icon: Clock, title: "Same Day Order", desc: "Order before 9 PM, receive it the next morning.", bg: "bg-amber-50", iconBg: "bg-amber-400" },
  { icon: ShieldCheck, title: "Quality Tested", desc: "Every batch tested for purity before dispatch.", bg: "bg-blue-50", iconBg: "bg-blue-500" },
  { icon: Leaf, title: "100% Organic", desc: "No preservatives, no additives — farm straight.", bg: "bg-emerald-50", iconBg: "bg-emerald-500" },
];

export default function Delivery() {
  return (
    <section id="delivery" className="section-padding bg-[#FFF6E8]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-sm uppercase tracking-widest mb-3"
          >
            Pricing & Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            Simple Pricing,{" "}
            <span className="text-[#4CAF50]">Pure Quality</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-gray-500 mt-4 max-w-xl mx-auto text-sm md:text-base"
          >
            Honest prices, no hidden charges. Order what you need, when you need it.
          </motion.p>
        </div>

        {/* ── MOBILE: stacked cards (< md) ── */}
        <div className="grid grid-cols-2 gap-3 md:hidden mb-12">
          {pricing.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-2"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-4 h-4" />
              </div>
              <p className="font-semibold text-gray-800 text-sm leading-tight">{item.name}</p>
              <p className="text-xs text-gray-400">{item.unit}</p>
              <p className="text-lg font-bold text-[#4CAF50] mt-auto">{item.price}</p>
            </motion.div>
          ))}
        </div>

        {/* ── TABLET: two-column card grid (md only) ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-5 mb-14">
          {pricing.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.unit}</p>
              </div>
              <span className="text-xl font-bold text-[#4CAF50] flex-shrink-0">{item.price}</span>
            </motion.div>
          ))}
        </div>

        {/* ── DESKTOP: styled table (lg+) ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="hidden lg:block bg-white rounded-3xl shadow-md overflow-hidden mb-14"
        >
          <div className="grid grid-cols-3 bg-[#4CAF50] text-white text-sm font-semibold px-8 py-4">
            <span>Product</span>
            <span className="text-center">Quantity</span>
            <span className="text-right">Price</span>
          </div>
          {pricing.map((item, i) => (
            <div
              key={i}
              className={`grid grid-cols-3 px-8 py-4 text-sm items-center border-b border-gray-50 last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-[#fafafa]"}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="font-medium text-gray-800">{item.name}</span>
              </div>
              <span className="text-center text-gray-500">{item.unit}</span>
              <span className="text-right font-bold text-[#4CAF50] text-base">{item.price}</span>
            </div>
          ))}
        </motion.div>

        {/* ── SERVICES ── */}
        {/* Mobile: horizontal scroll cards */}
        <div className="md:hidden flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 snap-x snap-mandatory">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`${s.bg} rounded-2xl p-5 flex-shrink-0 w-60 snap-start`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.iconBg}`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{s.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tablet: 2x2 grid */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`${s.bg} rounded-2xl p-6 flex gap-4 items-start`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${s.iconBg}`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: 4 columns */}
        <div className="hidden lg:grid grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`${s.bg} rounded-2xl p-6 text-center`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${s.iconBg}`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
