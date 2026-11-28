"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import HeroCarousel from "@/components/HeroCarousel";
import HomeCatalog from "@/components/HomeCatalog";
import BottomNav from "@/components/BottomNav";
import { fallbackGames, type Game } from "@/data/games";
import { getActiveFlashSales, getStoreGames, getStoreProductsForPromo } from "@/lib/store-data";

type Promo = { eyebrow: string; title: string; subtitle: string };

export default function Storefront() {
  const [games, setGames] = useState<Game[]>(fallbackGames);
  const [promos, setPromos] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      try {
        const [remoteGames, sales] = await Promise.all([
          getStoreGames(),
          getActiveFlashSales()
        ]);
        const promoProducts = await getStoreProductsForPromo(sales);
        if (cancelled) return;

        if (remoteGames.length) setGames(remoteGames);
        setPromos(promoProducts.map((promo) => ({
          eyebrow: "FLASH SALE AKTIF",
          title: promo.gameName,
          subtitle: `${promo.productName} mulai Rp${promo.promoPrice.toLocaleString("id-ID")}`
        })));
      } catch (error) {
        console.error("Supabase catalog load failed:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadCatalog();
    return () => { cancelled = true; };
  }, []);

  return (
    <main id="home" className="relative mx-auto min-h-screen max-w-md bg-white pb-28 shadow-sm">
      <TopHeader />
      <HeroCarousel promos={promos} />
      <section id="catalog" className="pt-1">
        <HomeCatalog games={games} />
        {loading ? <p className="px-4 pb-4 text-center text-[10px] text-slate-400">Memuat katalog terbaru…</p> : null}
      </section>
      <button aria-label="Chat SKIEESTORE AI" className="fixed bottom-[76px] right-4 z-50 flex items-center gap-2 rounded-full bg-blue-900 px-4 py-3 text-xs font-bold text-white shadow-md">
        <MessageCircle size={17} /> SKIEESTORE AI
      </button>
      <BottomNav />
    </main>
  );
}
