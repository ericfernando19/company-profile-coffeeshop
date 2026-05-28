"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Putri",
    role: "Digital Nomad",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
    text: "Tempat favorit buat kerja! Kapusinonya juara, wifi kenceng, suasananya adem banget. Udah kayak second home.",
    rating: 5,
  },
  {
    name: "Adi Pratama",
    role: "Content Creator",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
    text: "Cold brew-nya beda sendiri. Biji kopi yang dipake kelihatan beneran berkualitas. Recommended banget!",
    rating: 5,
  },
  {
    name: "Maya Dewi",
    role: "Mahasiswa",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
    text: "Latte art-nya cantik banget, rasanya juga enak. Tempatnya aesthetic, cocok buat foto-foto.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Testimoni
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            Kata{" "}
            <span className="text-coffee-700">Mereka</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-cream-light rounded-2xl p-6 sm:p-8 border border-coffee-100/50 hover:shadow-md transition-all duration-300"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-coffee-200" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-amber-500 fill-amber-500"
                  />
                ))}
              </div>

              <p className="text-coffee-800/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-semibold text-coffee-900">
                    {item.name}
                  </h4>
                  <p className="text-xs text-coffee-800/50">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
