"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, CalendarDays } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-20 sm:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-coffee-600 font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Lokasi & Jam Buka
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            Temukan{" "}
            <span className="text-coffee-700">KopiKita</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-coffee-100/50">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-coffee-50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-coffee-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-coffee-900 mb-1">
                    Alamat
                  </h3>
                  <p className="text-sm text-coffee-800/70 leading-relaxed">
                    Jl. Kopi Nikmat No. 123
                    <br />
                    Kota Bandung, Jawa Barat 40123
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-coffee-100/50">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-coffee-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-coffee-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-coffee-900 mb-3">
                    Jam Buka
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-coffee-800/70">Senin - Jumat</span>
                      <span className="font-medium text-coffee-800">
                        07:00 - 22:00
                      </span>
                    </div>
                    <div className="w-full h-px bg-coffee-100" />
                    <div className="flex items-center justify-between">
                      <span className="text-coffee-800/70">Sabtu</span>
                      <span className="font-medium text-coffee-800">
                        08:00 - 23:00
                      </span>
                    </div>
                    <div className="w-full h-px bg-coffee-100" />
                    <div className="flex items-center justify-between">
                      <span className="text-coffee-800/70">Minggu</span>
                      <span className="font-medium text-coffee-800">
                        09:00 - 21:00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-coffee-100/50">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-coffee-50 flex items-center justify-center flex-shrink-0">
                  <CalendarDays className="w-5 h-5 text-coffee-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-coffee-900 mb-1">
                    Happy Hour
                  </h3>
                  <p className="text-sm text-coffee-800/70">
                    Setiap hari pukul 15:00 - 17:00
                    <br />
                    Diskon 20% untuk semua minuman
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-md h-[400px] sm:h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.4218890736353!2d107.61323697480896!3d-6.920555967299844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6204a1b3b3d%3A0x5014c4e5b5c5a5c5!2sBandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1690000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
