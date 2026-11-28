"use client";
import { useState } from "react";
import { Zap, ChevronRight } from "lucide-react";

type Promo = { title: string; subtitle: string; eyebrow?: string };
const fallbackSlides: Promo[] = [
  { eyebrow: "PROMO SPESIAL HARI INI", title: "FLASH SALE SKIEESTORE", subtitle: "Top up game favoritmu, harga makin hemat!" },
  { eyebrow: "BONUS UNTUK KAMU", title: "TOP UP + CASHBACK", subtitle: "Nikmati penawaran menarik setiap transaksi." }
];

export default function HeroCarousel({ promos = [] }: { promos?: Promo[] }) {
  const slides = promos.length ? promos : fallbackSlides;
  const [active, setActive] = useState(0);
  const current = slides[active] ?? slides[0];
  return (
    <section className="px-4 pt-3">
      <div className="relative min-h-[172px] overflow-hidden rounded-2xl bg-gradient-to-r from-blue-800 via-blue-700 to-indigo-950 p-5 text-white shadow-sm">
        <div className="absolute -right-5 -top-8 h-44 w-44 rounded-full border-[24px] border-white/10" />
        <div className="relative z-10 max-w-[245px]">
          <p className="mb-2 flex items-center gap-1 text-[9px] font-bold tracking-widest text-blue-100"><Zap size={12} />{current.eyebrow ?? "PROMO SKIEESTORE"}</p>
          <h1 className="text-[25px] font-black leading-tight">{current.title}</h1>
          <p className="mt-2 text-[10px] text-blue-100">{current.subtitle}</p>
          <a href="#catalog" className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 text-[10px] font-bold text-blue-900">Belanja sekarang<ChevronRight size={13} /></a>
        </div>
        <div className="absolute bottom-5 right-6 text-6xl opacity-20">⚡</div>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {slides.map((_, index) => <button key={index} aria-label={`Banner ${index + 1}`} onClick={() => setActive(index)} className={`h-1.5 rounded-full transition-all ${active === index ? "w-6 bg-blue-700" : "w-1.5 bg-slate-300"}`} />)}
      </div>
    </section>
  );
}
