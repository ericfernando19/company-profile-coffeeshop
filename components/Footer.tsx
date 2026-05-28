"use client";

import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

const footerLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Galeri", href: "#gallery" },
  { label: "Lokasi", href: "#location" },
  { label: "Kontak", href: "#contact" },
];

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "Twitter":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      );
    case "Youtube":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
        </svg>
      );
    default:
      return null;
  }
}

const socialLinks = [
  { name: "Instagram", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "Youtube", href: "#" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="lg:col-span-2">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleClick("#home");
                }}
                className="inline-flex items-center gap-2 mb-4 group"
              >
                <Coffee className="w-6 h-6 text-coffee-400 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-lg font-semibold text-white">
                  KopiKita
                </span>
              </a>
              <p className="text-white/50 text-sm leading-relaxed max-w-md mb-6">
                KopiKita adalah coffee shop premium yang menyajikan kopi
                berkualitas dengan suasana nyaman. Setiap cangkir dibuat
                dengan cinta dan biji kopi pilihan terbaik.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-coffee-700 flex items-center justify-center transition-all duration-300 group"
                  >
                    <span className="text-white/60 group-hover:text-white transition-colors">
                      <SocialIcon name={social.name} />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                Navigasi
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(link.href);
                      }}
                      className="text-sm text-white/50 hover:text-coffee-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                Jam Buka
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li className="text-white/50">
                  Sen - Jum:{" "}
                  <span className="text-white/70">07:00 - 22:00</span>
                </li>
                <li className="text-white/50">
                  Sabtu:{" "}
                  <span className="text-white/70">08:00 - 23:00</span>
                </li>
                <li className="text-white/50">
                  Minggu:{" "}
                  <span className="text-white/70">09:00 - 21:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <p className="text-center text-sm text-white/40">
            &copy; {new Date().getFullYear()} KopiKita. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
