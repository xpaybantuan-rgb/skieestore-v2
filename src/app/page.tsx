import { MessageCircle } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import HeroCarousel from "@/components/HeroCarousel";
import HomeCatalog from "@/components/HomeCatalog";
import BottomNav from "@/components/BottomNav";
import { fallbackGames } from "@/data/games";
import { getActiveFlashSales, getStoreGames, getStoreProductsForPromo } from "@/lib/store-data";

export const runtime = "edge";
export const revalidate = 60;

export default async function HomePage() {
  const [remoteGames, flashSales] = await Promise.all([getStoreGames(), getActiveFlashSales()]);
  const games = remoteGames.length ? remoteGames : fallbackGames;
  const promoCards = await getStoreProductsForPromo(flashSales);
  const promos = promoCards.map((promo) => ({
    eyebrow: "FLASH SALE AKTIF",
    title: promo.gameName,
    subtitle: `${promo.productName} mulai Rp${promo.promoPrice.toLocaleString("id-ID")}`
  }));

  return (
    <main id="home" className="relative mx-auto min-h-screen max-w-md bg-white pb-28 shadow-sm">
      <TopHeader />
      <HeroCarousel promos={promos} />
      <section id="catalog" className="pt-1">
        <HomeCatalog games={games} />
      </section>
      <button aria-label="Chat SKIEESTORE AI" className="fixed bottom-[76px] right-4 z-50 flex items-center gap-2 rounded-full bg-blue-900 px-4 py-3 text-xs font-bold text-white shadow-md">
        <MessageCircle size={17} /> SKIEESTORE AI
      </button>
      <BottomNav />
    </main>
  );
}
