"use client";

import { motion } from "framer-motion";
import { Coffee, Sofa, Wifi, Award } from "lucide-react";

const reasons = [
  {
    icon: Coffee,
    title: "Biji Kopi Premium",
    desc: "Kami hanya menggunakan biji kopi arabika grade-A dari perkebunan terbaik di Indonesia.",
    color: "bg-coffee-50 text-coffee-700",
  },
  {
    icon: Sofa,
    title: "Tempat Nyaman",
    desc: "Interior modern dengan pencahayaan hangat yang sempurna untuk bersantai atau bekerja.",
    color: "bg-coffee-50 text-coffee-700",
  },
  {
    icon: Wifi,
    title: "WiFi Cepat",
    desc: "Koneksi internet高速 dengan bandwidth besar, cocok untuk remote working.",
    color: "bg-coffee-50 text-coffee-700",
  },
  {
    icon: Award,
    title: "Barista Profesional",
    desc: "Tim barista bersertifikat dengan pengalaman lebih dari 5 tahun di industri kopi.",
    color: "bg-coffee-50 text-coffee-700",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Mengapa Kami
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            Kenapa Memilih{" "}
            <span className="text-coffee-700">KopiKita</span>?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-6 sm:p-8 text-center hover:shadow-md transition-all duration-300 border border-coffee-100/50 hover:border-coffee-200/80 hover:-translate-y-1"
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${item.color} mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-coffee-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-coffee-800/60 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
