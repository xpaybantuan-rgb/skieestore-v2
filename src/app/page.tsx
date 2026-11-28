"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import HeroCarousel from "@/components/HeroCarousel";
import CategoryFilters from "@/components/CategoryFilters";
import GameGrid from "@/components/GameGrid";
import BottomNav from "@/components/BottomNav";
export default function HomePage(){const [category,setCategory]=useState("Lagi Populer");return <main id="home" className="relative mx-auto min-h-screen max-w-md bg-white pb-28 shadow-sm"><TopHeader/><HeroCarousel/><section><CategoryFilters active={category} onChange={setCategory}/><div className="mb-4 flex items-center justify-between px-4"><div><h2 className="text-base font-extrabold text-slate-900">Pilih Game Favorit</h2><p className="mt-0.5 text-[10px] text-slate-400">Top up cepat, aman, dan praktis</p></div><span className="text-[10px] font-semibold text-blue-700">Lihat semua</span></div><GameGrid category={category}/></section><button aria-label="Chat SKIEESTORE AI" className="fixed bottom-[76px] right-4 z-50 flex items-center gap-2 rounded-full bg-blue-900 px-4 py-3 text-xs font-bold text-white shadow-md"><MessageCircle size={17}/> SKIEESTORE AI</button><BottomNav/></main>}