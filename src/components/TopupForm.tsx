"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import type { StoreGame, StoreProduct } from "@/lib/supabase";

const rupiah = (value: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

export default function TopupForm({ game, products }: { game: StoreGame; products: StoreProduct[] }) {
  const [userId, setUserId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [payment, setPayment] = useState("QRIS");
  const [notice, setNotice] = useState("");
  const selected = useMemo(() => products.find((product) => product.id === selectedProduct), [products, selectedProduct]);
  const displayPrice = (product: StoreProduct) => product.promo_price && product.promo_price < product.sell_price ? product.promo_price : product.sell_price;

  return (
    <main className="mx-auto min-h-screen max-w-md bg-slate-50 pb-28">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-100 bg-white px-4">
        <Link href="/" aria-label="Kembali" className="rounded-full bg-slate-100 p-2 text-slate-700"><ArrowLeft size={18} /></Link>
        <span className="text-sm font-bold text-slate-800">{game.name}</span>
      </header>

      <section className="bg-white px-4 pb-5 pt-3">
        <div className="relative h-36 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-800 to-indigo-950">
          {game.banner_url || game.image_url ? <img src={(game.banner_url || game.image_url) as string} alt={game.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-3xl font-black text-white">{game.name}</div>}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/70 to-transparent" />
          <h1 className="absolute bottom-4 left-4 text-xl font-extrabold text-white">{game.name}</h1>
        </div>
      </section>

      <div className="space-y-4 px-4 pt-4">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">1</span><h2 className="text-sm font-bold text-slate-800">Masukkan Data Akun</h2></div>
          <label className="mb-1 block text-xs font-medium text-slate-600">User ID</label>
          <input value={userId} onChange={(event) => setUserId(event.target.value)} inputMode="numeric" placeholder="Masukkan User ID" className="mb-3 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          <label className="mb-1 block text-xs font-medium text-slate-600">Server / Zone ID <span className="font-normal text-slate-400">(jika diperlukan)</span></label>
          <input value={zoneId} onChange={(event) => setZoneId(event.target.value)} placeholder="Masukkan Server / Zone ID" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">2</span><h2 className="text-sm font-bold text-slate-800">Pilih Nominal</h2></div>
          {products.length ? <div className="grid grid-cols-2 gap-2">{products.map((product) => <button type="button" key={product.id} onClick={() => setSelectedProduct(product.id)} className={`relative rounded-xl border p-3 text-left transition ${selectedProduct === product.id ? "border-blue-600 bg-blue-50 ring-1 ring-blue-500" : "border-slate-200 bg-white"}`}><span className="block pr-1 text-xs font-semibold text-slate-700">{product.name}</span><span className="mt-2 block text-sm font-extrabold text-blue-800">{rupiah(displayPrice(product))}</span>{product.promo_price && product.promo_price < product.sell_price ? <span className="absolute right-2 top-2 rounded-full bg-red-500 px-1.5 py-0.5 text-[8px] font-bold text-white">PROMO</span> : null}{selectedProduct === product.id ? <CheckCircle2 size={16} className="absolute bottom-3 right-2 text-blue-700" /> : null}</button>)}</div> : <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">Produk belum tersedia untuk game ini.</p>}
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">3</span><h2 className="text-sm font-bold text-slate-800">Metode Pembayaran</h2></div>
          <div className="grid grid-cols-2 gap-2">{["QRIS","E-Wallet"].map((method) => <button type="button" key={method} onClick={() => setPayment(method)} className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-semibold ${payment === method ? "border-blue-600 bg-blue-50 text-blue-800" : "border-slate-200 text-slate-600"}`}><CreditCard size={16}/>{method}</button>)}</div>
          <p className="mt-3 flex items-center gap-1 text-[10px] text-slate-400"><ShieldCheck size={13}/> Pembayaran aman — pilihan metode akan dikonfirmasi saat checkout tersedia.</p>
        </section>
      </div>

      {notice ? <p role="status" className="mx-4 mt-3 rounded-xl bg-blue-50 p-3 text-xs text-blue-800">{notice}</p> : null}
      <footer className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-slate-100 bg-white p-3 pb-[max(env(safe-area-inset-bottom),12px)] shadow-sm">
        <div className="mb-2 flex items-center justify-between px-1"><span className="text-xs text-slate-500">{selected?.name ?? "Pilih nominal terlebih dahulu"}</span><strong className="text-sm text-slate-900">{selected ? rupiah(displayPrice(selected)) : "—"}</strong></div>
        <button type="button" disabled={!userId.trim() || !selected} onClick={() => setNotice("Form sudah dipilih. Pembuatan pesanan dan pembayaran gateway belum diaktifkan; tidak ada transaksi yang dikirim.")} className="w-full rounded-full bg-blue-700 py-3.5 text-sm font-bold text-white shadow-sm disabled:cursor-not-allowed disabled:bg-slate-300">Beli Sekarang</button>
      </footer>
    </main>
  );
}
