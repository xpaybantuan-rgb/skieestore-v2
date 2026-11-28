import { notFound } from "next/navigation";
import TopupForm from "@/components/TopupForm";
import { getGameBySlug, getProductsForGame } from "@/lib/store-data";

export const runtime = "edge";
export const revalidate = 60;

export default async function TopupPage({ params }: { params: { slug: string } }) {
  const game = await getGameBySlug(params.slug);
  if (!game) notFound();
  const products = await getProductsForGame(game.id);
  return <TopupForm game={game} products={products} />;
}
