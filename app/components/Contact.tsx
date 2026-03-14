"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useState } from "react";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "PureNest Farm, NH-48, Pune–Mumbai Highway, Maharashtra 410501",
    color: "bg-[#4CAF50]/10 text-[#4CAF50]",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    color: "bg-[#4DA8DA]/10 text-[#4DA8DA]",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@purenestdairy.com",
    color: "bg-[#FFC857]/10 text-[#FFC857]",
  },
];

function ContactForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 lg:p-10 shadow-lg border border-gray-100">
      <h3 className="font-bold text-xl md:text-2xl text-gray-900 mb-1.5">Send us a message</h3>
      <p className="text-gray-500 text-sm mb-6">
        Have a question or want to place a bulk order? We'll get back to you within 24 hours.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Full Name</label>
            <input type="text" required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Phone</label>
            <input type="tel" placeholder="+91 00000 00000" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/10 transition-all" />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Email Address</label>
          <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/10 transition-all" />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Subject</label>
          <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/10 transition-all bg-white">
            <option>General Inquiry</option>
            <option>Subscription Query</option>
            <option>Bulk Order</option>
            <option>Feedback</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Message</label>
          <textarea required rows={4} placeholder="Tell us how we can help..." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/10 transition-all resize-none" />
        </div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-sm transition-all ${
            sent ? "bg-[#4CAF50]/20 text-[#4CAF50]" : "bg-[#4CAF50] text-white hover:bg-[#43a047] shadow-lg hover:shadow-green-500/30"
          }`}
        >
          {sent ? "✓ Message Sent!" : <><Send className="w-4 h-4" /> Send Message</>}
        </motion.button>
      </form>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#4CAF50] font-semibold text-xs md:text-sm uppercase tracking-widest mb-3"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            We'd Love to <span className="text-[#4CAF50]">Hear From You</span>
          </motion.h2>
        </div>

        {/* ── MOBILE (< md): stacked ── */}
        <div className="md:hidden flex flex-col gap-6">
          {/* Contact cards */}
          <div className="flex flex-col gap-3">
            {contactItems.map((item) => (
              <div key={item.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-sm text-gray-700 font-medium leading-snug">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-48">
            <iframe
              title="PureNest Dairy Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEzLjQiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ContactForm />
        </div>

        {/* ── TABLET (md–lg): info + map on top, form below ── */}
        <div className="hidden md:flex lg:hidden flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-3 gap-4"
          >
            {contactItems.map((item) => (
              <div key={item.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-sm text-gray-700 font-medium leading-snug">{item.value}</p>
              </div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 h-56"
          >
            <iframe
              title="PureNest Dairy Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEzLjQiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <ContactForm />
          </motion.div>
        </div>

        {/* ── DESKTOP (lg+): side-by-side ── */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="grid sm:grid-cols-3 gap-5">
              {contactItems.map((item) => (
                <div key={item.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-sm text-gray-700 font-medium leading-snug">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex-1 min-h-[280px]">
              <iframe
                title="PureNest Dairy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEzLjQiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%" style={{ border: 0, minHeight: "280px" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ContactForm />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
