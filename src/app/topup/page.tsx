"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import TopupForm from "@/components/TopupForm";
import { getGameBySlug, getProductsForGame } from "@/lib/store-data";
import type { StoreGame, StoreProduct } from "@/lib/supabase";

export default function TopupPage() {
  const [game, setGame] = useState<StoreGame | null>(null);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const slug = new URLSearchParams(window.location.search).get("game");

    async function loadGame() {
      if (!slug) {
        setMissing(true);
        setLoading(false);
        return;
      }
      try {
        const foundGame = await getGameBySlug(slug);
        if (cancelled) return;
        if (!foundGame) {
          setMissing(true);
          return;
        }
        setGame(foundGame);
        const items = await getProductsForGame(foundGame.id);
        if (!cancelled) setProducts(items);
      } catch (error) {
        console.error("Top-up detail load failed:", error);
        if (!cancelled) setMissing(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadGame();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return <main className="mx-auto min-h-screen max-w-md bg-slate-50 p-6 text-center text-sm text-slate-500">Memuat detail game…</main>;
  }

  if (missing || !game) {
    return (
      <main className="mx-auto min-h-screen max-w-md bg-slate-50 p-6">
        <p className="mb-4 text-sm text-slate-600">Game tidak ditemukan. Periksa katalog dan koneksi Supabase.</p>
        <Link href="/" className="text-sm font-bold text-blue-700">Kembali ke katalog</Link>
      </main>
    );
  }

  return <TopupForm game={game} products={products} />;
}
