"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, Leaf } from "lucide-react";

const highlights = [
  {
    icon: Coffee,
    title: "Biji Kopi Terbaik",
    desc: "Kami hanya memilih biji kopi arabika pilihan dari petani lokal terbaik.",
  },
  {
    icon: Heart,
    title: "Dibuat dengan Cinta",
    desc: "Setiap cangkir dibuat dengan penuh perhatian oleh barista profesional kami.",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    desc: "Berkomitmen pada praktik ramah lingkungan dan mendukung petani lokal.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Tentang Kami
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900 leading-tight mb-6">
              Cerita di Balik
              <br />
              <span className="text-coffee-700">Setiap Cangkir</span>
            </h2>
            <p className="text-coffee-800/70 leading-relaxed mb-8">
              Berawal dari kecintaan terhadap kopi nusantara, KopiKita hadir
              untuk menghadirkan pengalaman ngopi yang tak terlupakan. Kami
              menggabungkan biji kopi pilihan dengan teknik brewing modern
              untuk menciptakan harmoni rasa yang sempurna di setiap cangkir.
            </p>
            <p className="text-coffee-800/70 leading-relaxed mb-8">
              Dengan suasana yang hangat dan nyaman, KopiKita menjadi tempat
              sempurna untuk bekerja, bertemu teman, atau sekadar menikmati
              waktu sendiri dengan secangkir kopi favorit Anda.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              {highlights.map((item) => (
                <div key={item.title} className="text-center sm:text-left">
                  <item.icon className="w-6 h-6 text-coffee-600 mb-2 mx-auto sm:mx-0" />
                  <h4 className="font-semibold text-coffee-900 text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-coffee-800/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop"
                alt="Coffee shop interior"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg px-6 py-4 hidden sm:block">
              <p className="text-3xl font-bold text-coffee-700">5+</p>
              <p className="text-xs text-coffee-800/60">Tahun Berdiri</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
