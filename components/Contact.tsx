"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, Send } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const contacts = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+62 812-3456-7890",
    href: "https://wa.me/6281234567890",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@kopikita.coffee",
    href: "https://instagram.com/kopikita.coffee",
    color: "text-pink-600 bg-pink-50",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@kopikita.com",
    href: "mailto:hello@kopikita.com",
    color: "text-coffee-700 bg-coffee-50",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Hubungi Kami
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            Yuk,{" "}
            <span className="text-coffee-700">Ngobrol</span>{" "}
            Bareng!
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-12">
            {contacts.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex flex-col items-center gap-3 bg-cream-light rounded-2xl p-6 sm:p-8 border border-coffee-100/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-coffee-800/50 uppercase tracking-wider font-medium mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-coffee-900">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-cream-light rounded-2xl p-6 sm:p-10 border border-coffee-100/50"
          >
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
              <input
                type="text"
                placeholder="Nama Anda"
                className="w-full px-4 py-3 rounded-xl bg-white border border-coffee-200/60 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all text-sm text-coffee-900 placeholder:text-coffee-400"
              />
              <input
                type="email"
                placeholder="Email Anda"
                className="w-full px-4 py-3 rounded-xl bg-white border border-coffee-200/60 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all text-sm text-coffee-900 placeholder:text-coffee-400"
              />
            </div>
            <textarea
              rows={4}
              placeholder="Pesan Anda..."
              className="w-full px-4 py-3 rounded-xl bg-white border border-coffee-200/60 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all text-sm text-coffee-900 placeholder:text-coffee-400 mb-6 resize-none"
            />

            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 bg-coffee-700 hover:bg-coffee-800 text-white font-medium rounded-xl transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              Kirim Pesan
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
