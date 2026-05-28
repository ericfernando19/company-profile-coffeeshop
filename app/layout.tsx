import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KopiKita | Premium Coffee Shop",
  description:
    "Nikmati secangkir kopi terbaik setiap hari di KopiKita. Suasana nyaman, biji kopi premium, dan barista profesional.",
  openGraph: {
    title: "KopiKita | Premium Coffee Shop",
    description:
      "Nikmati secangkir kopi terbaik setiap hari di KopiKita. Suasana nyaman, biji kopi premium, dan barista profesional.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
