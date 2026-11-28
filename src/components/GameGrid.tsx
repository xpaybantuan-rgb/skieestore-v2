import Link from "next/link";
import type { Game } from "@/data/games";

export default function GameGrid({ games, category }: { games: Game[]; category: string }) {
  const filtered = category === "Lagi Populer" ? games : games.filter((game) => game.category === category);
  if (!filtered.length) return <p className="px-4 py-10 text-center text-sm text-slate-400">Belum ada game di kategori ini.</p>;

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5 px-4">
      {filtered.map((game) => (
        <Link href={`/topup?game=${encodeURIComponent(game.slug)}`} key={game.id} className="min-w-0">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-200 shadow-sm">
            {game.image_url ? (
              <img src={game.image_url} alt={game.name} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl font-black text-blue-800">{game.name.slice(0, 1)}</div>
            )}
            <span className="absolute right-1.5 top-1.5 rounded-full bg-red-500 px-2 py-1 text-[9px] font-extrabold text-white">PROMO</span>
            <span className="absolute inset-x-0 bottom-0 bg-amber-400 py-1 text-center text-[9px] font-black tracking-wider text-amber-950">CASHBACK</span>
          </div>
          <h3 className="mt-2 min-h-8 text-center text-[11px] font-semibold leading-4 text-slate-700">{game.name}</h3>
        </Link>
      ))}
    </div>
  );
}
