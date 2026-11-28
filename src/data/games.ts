export type Game = {
  id: string;
  slug: string;
  name: string;
  category: string;
  image_url: string | null;
  banner_url: string | null;
  sort_order: number;
};

export const fallbackGames: Game[] = [
  { id: "fallback-ml", slug: "mobile-legends", name: "Mobile Legends", category: "Mobile", image_url: null, banner_url: null, sort_order: 1 },
  { id: "fallback-ff", slug: "free-fire", name: "Free Fire", category: "Mobile", image_url: null, banner_url: null, sort_order: 2 },
  { id: "fallback-pubg", slug: "pubg-mobile", name: "PUBG Mobile", category: "Mobile", image_url: null, banner_url: null, sort_order: 3 },
  { id: "fallback-valorant", slug: "valorant", name: "Valorant", category: "PC", image_url: null, banner_url: null, sort_order: 4 },
  { id: "fallback-roblox", slug: "roblox", name: "Roblox", category: "Voucher", image_url: null, banner_url: null, sort_order: 5 },
  { id: "fallback-spotify", slug: "spotify", name: "Spotify", category: "Streaming", image_url: null, banner_url: null, sort_order: 6 }
];
