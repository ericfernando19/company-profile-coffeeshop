"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const menuItems = [
  {
    name: "Espresso Classic",
    price: "Rp 28.000",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=2070&auto=format&fit=crop",
    desc: "Espresso murni dengan crema sempurna",
  },
  {
    name: "Cappuccino",
    price: "Rp 38.000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2070&auto=format&fit=crop",
    desc: "Perpaduan espresso dan steamed milk yang lembut",
  },
  {
    name: "Latte Art",
    price: "Rp 42.000",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2070&auto=format&fit=crop",
    desc: "Latte dengan seni foam yang indah",
  },
  {
    name: "Cold Brew",
    price: "Rp 35.000",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2070&auto=format&fit=crop",
    desc: "Kopi dingin dengan ekstraksi 12 jam",
  },
  {
    name: "Mocha Delight",
    price: "Rp 45.000",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=2070&auto=format&fit=crop",
    desc: "Kombinasi coklat dan espresso yang kaya",
  },
  {
    name: "Manual Brew",
    price: "Rp 50.000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2070&auto=format&fit=crop",
    desc: "V60 pour over dengan biji pilihan",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Menu Pilihan
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            Signature{" "}
            <span className="text-coffee-700">Menu Kami</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {menuItems.map((item) => (
            <motion.div
              key={item.name}
              variants={itemVariants}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-coffee-100/50 hover:border-coffee-200/80"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-medium text-coffee-800">
                    {item.rating}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-coffee-900">
                    {item.name}
                  </h3>
                  <span className="text-coffee-700 font-semibold text-sm">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-coffee-800/60">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
