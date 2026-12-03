import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "RakAruna — Katalog Referensi Mahasiswa",
  description: "Katalog perpustakaan mini menggunakan Next.js 16 dan App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-emerald-100 bg-emerald-950 py-5 text-center text-sm text-emerald-100">
          Agil Ramadhan · NPM 243040018 · Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
