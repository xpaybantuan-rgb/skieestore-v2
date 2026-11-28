import { supabase, type StoreFlashSale, type StoreGame, type StoreProduct } from "@/lib/supabase";
import { fallbackGames } from "@/data/games";

export async function getStoreGames(): Promise<StoreGame[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from("xpaypoint_games")
    .select("id,slug,name,category,image_url,banner_url,sort_order")
    .eq("is_active", true).order("sort_order", { ascending: true });
  if (error) { console.error("Game catalog read failed:", error.message); return []; }
  return (data ?? []) as StoreGame[];
}

export async function getGameBySlug(slug: string): Promise<StoreGame | null> {
  if (!supabase) return (fallbackGames.find((game) => game.slug === slug) as StoreGame | undefined) ?? null;
  const { data, error } = await supabase.from("xpaypoint_games")
    .select("id,slug,name,category,image_url,banner_url,sort_order")
    .eq("slug", slug).eq("is_active", true).maybeSingle();
  if (error) { console.error("Game detail read failed:", error.message); return null; }
  return (data as StoreGame | null) ?? null;
}

export async function getProductsForGame(gameId: string): Promise<StoreProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from("xpaypoint_products")
    .select("id,game_id,name,description,nominal_value,sell_price,base_price,sort_order,metadata")
    .eq("game_id", gameId).eq("is_active", true)
    .order("sort_order", { ascending: true }).order("sell_price", { ascending: true });
  if (error) { console.error("Game products read failed:", error.message); return []; }
  const products = (data ?? []) as StoreProduct[];
  if (!products.length) return [];
  const now = new Date().toISOString();
  const { data: sales, error: salesError } = await supabase.from("xpaypoint_flash_sales")
    .select("product_id,promo_price").eq("is_active", true)
    .lte("starts_at", now).gte("ends_at", now)
    .in("product_id", products.map((product) => product.id));
  if (salesError) console.error("Product flash sale lookup failed:", salesError.message);
  const promoPrices = new Map((sales ?? []).map((sale) => [sale.product_id, sale.promo_price]));
  return products.map((product) => ({ ...product, promo_price: promoPrices.get(product.id) ?? null }));
}

export async function getActiveFlashSales(): Promise<StoreFlashSale[]> {
  if (!supabase) return [];
  const now = new Date().toISOString();
  const { data, error } = await supabase.from("xpaypoint_flash_sales")
    .select("id,product_id,promo_price,starts_at,ends_at")
    .eq("is_active", true).lte("starts_at", now).gte("ends_at", now)
    .order("ends_at", { ascending: true });
  if (error) { console.error("Flash sale read failed:", error.message); return []; }
  return (data ?? []) as StoreFlashSale[];
}

export async function getStoreProductsForPromo(sales: StoreFlashSale[]) {
  if (!supabase || !sales.length) return [];
  const ids = sales.map((sale) => sale.product_id);
  const { data, error } = await supabase.from("xpaypoint_products")
    .select("id,name,game_id").in("id", ids);
  if (error) { console.error("Flash sale product lookup failed:", error.message); return []; }
  const products = (data ?? []) as Pick<StoreProduct, "id" | "name" | "game_id">[];
  const gameIds = [...new Set(products.map((product) => product.game_id))];
  const { data: gameRows, error: gameError } = await supabase.from("xpaypoint_games")
    .select("id,name").in("id", gameIds);
  if (gameError) { console.error("Flash sale game lookup failed:", gameError.message); return []; }
  const names = new Map((gameRows ?? []).map((game) => [game.id, game.name]));
  return sales.flatMap((sale) => {
    const product = products.find((item) => item.id === sale.product_id);
    return product ? [{ productName: product.name, gameName: names.get(product.game_id) ?? "Promo SKIEESTORE", promoPrice: sale.promo_price }] : [];
  });
}
