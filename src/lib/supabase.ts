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
