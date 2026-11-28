import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Public anon client only. Never place a service-role key in NEXT_PUBLIC_*.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const isSupabaseConfigured = Boolean(supabase);

export type StoreGame = {
  id: string;
  slug: string;
  name: string;
  category: string;
  image_url: string | null;
  banner_url: string | null;
  sort_order: number;
};

export type StoreProduct = {
  id: string;
  game_id: string;
  name: string;
  description: string | null;
  nominal_value: number | null;
  sell_price: number;
  base_price: number | null;
  sort_order: number;
  metadata: Record<string, unknown> | null;
  promo_price?: number | null;
};

export type StoreFlashSale = {
  id: string;
  promo_price: number;
  starts_at: string;
  ends_at: string;
  product_id: string;
};

export async function getStoreGames(): Promise<StoreGame[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("xpaypoint_games")
    .select("id,slug,name,category,image_url,banner_url,sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("Supabase games query failed:", error.message);
    return [];
  }
  return (data ?? []) as StoreGame[];
}

export async function getGameBySlug(slug: string): Promise<StoreGame | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("xpaypoint_games")
    .select("id,slug,name,category,image_url,banner_url,sort_order")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) {
    console.error("Supabase game detail query failed:", error.message);
    return null;
  }
  return (data as StoreGame | null) ?? null;
}

export async function getProductsForGame(gameId: string): Promise<StoreProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("xpaypoint_products")
    .select("id,game_id,name,description,nominal_value,sell_price,base_price,sort_order,metadata")
    .eq("game_id", gameId)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("sell_price", { ascending: true });
  if (error) {
    console.error("Supabase products query failed:", error.message);
    return [];
  }
  return (data ?? []) as StoreProduct[];
}

export async function getActiveFlashSales(): Promise<StoreFlashSale[]> {
  if (!supabase) return [];
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("xpaypoint_flash_sales")
    .select("id,product_id,promo_price,starts_at,ends_at")
    .eq("is_active", true)
    .lte("starts_at", now)
    .gte("ends_at", now)
    .order("ends_at", { ascending: true });
  if (error) {
    console.error("Supabase flash sale query failed:", error.message);
    return [];
  }
  return (data ?? []) as StoreFlashSale[];
}
