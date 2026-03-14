"use client";
import { motion } from "framer-motion";
import { Sprout, FlaskConical, Zap, Users, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Sprout,
    title: "Farm Fresh",
    desc: "Sourced directly from our certified organic farms every single day.",
    color: "bg-[#4CAF50]/10 text-[#4CAF50]",
    border: "hover:border-[#4CAF50]/30",
  },
  {
    icon: FlaskConical,
    title: "Quality Tested",
    desc: "Every batch undergoes 12-point quality checks before delivery.",
    color: "bg-[#4DA8DA]/10 text-[#4DA8DA]",
    border: "hover:border-[#4DA8DA]/30",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Cold-chain logistics ensure freshness from farm to your door.",
    color: "bg-[#FFC857]/10 text-[#FFC857]",
    border: "hover:border-[#FFC857]/30",
  },
  {
    icon: Users,
    title: "Trusted by Families",
    desc: "Over 10,000 happy families across the city trust PureNest daily.",
    color: "bg-[#4CAF50]/10 text-[#4CAF50]",
    border: "hover:border-[#4CAF50]/30",
  },
  {
    icon: Award,
    title: "Award Winning",
    desc: "Recognized as the Best Organic Dairy Brand 3 years in a row.",
    color: "bg-[#4DA8DA]/10 text-[#4DA8DA]",
    border: "hover:border-[#4DA8DA]/30",
  },
  {
    icon: Clock,
    title: "On-Time Always",
    desc: "99.8% on-time delivery rate — because your morning matters.",
    color: "bg-[#FFC857]/10 text-[#FFC857]",
    border: "hover:border-[#FFC857]/30",
  },
];

export default function Features() {
  return (
    <section id="why" className="section-padding bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-xs md:text-sm uppercase tracking-widest mb-3"
          >
            Why PureNest
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            The PureNest{" "}
            <span className="text-[#4CAF50]">Difference</span>
          </motion.h2>
        </div>

        {/* ── MOBILE (< md): 2-col compact icon cards ── */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center"
            >
              <div className={`w-11 h-11 rounded-2xl ${f.color} flex items-center justify-center mx-auto mb-3`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 text-xs leading-tight mb-1">{f.title}</h3>
              <p className="text-gray-400 text-[11px] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── TABLET (md–lg): 2-col full cards with icon left ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`bg-white rounded-2xl p-5 border border-gray-100 ${f.border} transition-all duration-300 flex items-start gap-4`}
            >
              <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center flex-shrink-0`}>
                <f.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── DESKTOP (lg+): 3-col original ── */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`bg-white rounded-2xl p-7 border border-gray-100 ${f.border} transition-all duration-300 cursor-default group`}
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center mb-5`}
              >
                <f.icon className="w-7 h-7" />
              </motion.div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
