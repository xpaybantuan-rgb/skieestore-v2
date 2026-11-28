"use client";
import { useState } from "react";
import CategoryFilters from "@/components/CategoryFilters";
import GameGrid from "@/components/GameGrid";
import type { Game } from "@/data/games";

export default function HomeCatalog({ games }: { games: Game[] }) {
  const [category, setCategory] = useState("Lagi Populer");
  return (
    <>
      <CategoryFilters active={category} onChange={setCategory} />
      <div className="mb-4 flex items-center justify-between px-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Pilih Game Favorit</h2>
          <p className="mt-0.5 text-[10px] text-slate-400">Top up cepat, aman, dan praktis</p>
        </div>
        <span className="text-[10px] font-semibold text-blue-700">{games.length} game</span>
      </div>
      <GameGrid games={games} category={category} />
    </>
  );
}
