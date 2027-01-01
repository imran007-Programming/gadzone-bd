"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { CATEGORIES } from "@/data/products";

type HeaderProps = {
  query: string;
  onQueryChange: (value: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  cartCount: number;
  onCartOpen: () => void;
  onMenuOpen: () => void;
  onAccountOpen: () => void;
};

export default function Header({ query, onQueryChange, category, onCategoryChange, cartCount, onCartOpen, onMenuOpen, onAccountOpen }: HeaderProps) {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b border-brand-200/80 bg-gradient-to-r from-[#fffdf5]/95 via-[#faf5ff]/95 to-[#fef3c7]/95 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? "shadow-[0_18px_36px_-24px_rgba(13,148,136,0.45)]" : "shadow-none"}`}>
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center gap-1">
            <button onClick={onMenuOpen} className="rounded-full p-2 text-xl text-mute transition hover:bg-brand-500/15 hover:text-brand-700" aria-label="Open menu">☰</button>
          </div>
          <a href="#" className="flex items-center justify-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center ring-2 ring-white rotate-[-6deg] rounded-full border border-brand-100 shadow-[0_16px_30px_-12px_rgba(13,148,136,0.5)] bg-gradient-to-br from-brand-500 via-brand-700 to-gold-600 text-xl font-black text-white shadow-[0_14px_28px_-12px_rgba(13,148,136,0.55)]">G</span>
            <span className="leading-none"><span className="block text-lg font-black tracking-tight text-ink sm:text-xl">Gad<span className="text-brand-600">Zone</span> BD</span>
            <span className="hidden text-[11px] font-medium text-mute sm:block">Gadgets in Bangladesh</span></span>
          </a>
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            {session?.user ? (
              <>
                <Link href="/dashboard" className="flex items-center gap-2 rounded-full p-1 pr-2 hover:bg-brand-500/15 sm:pr-3" aria-label="My dashboard">
                  {session.user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={session.user.image} alt="" className="h-8 w-8 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-gold-600 text-sm font-black text-white">
                      {(session.user.name ?? session.user.email ?? "G").slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span className="hidden max-w-28 truncate text-sm font-bold text-ink md:inline">{session.user.name ?? "My Account"}</span>
                </Link>
                <Link href="/dashboard" className="hidden rounded-full px-3 py-1.5 text-xs font-bold text-mute hover:bg-brand-500/15 md:inline-flex">Dashboard</Link>
                {session.user.role === "admin" && (
                  <Link href="/admin" className="hidden rounded-full border border-gold-400/60 bg-gradient-to-r from-gold-700 to-gold-600 px-3 py-1.5 text-xs font-black text-white shadow-[0_0_20px_-6px_rgba(234,88,12,0.4)] md:inline-flex">Admin</Link>
                )}
                <button onClick={() => signOut({ callbackUrl: "/" })} className="hidden rounded-full px-3 py-1.5 text-xs font-bold text-mute hover:bg-brand-500/15 md:inline-flex">Sign out</button>
                <button onClick={() => signOut({ callbackUrl: "/" })} className="rounded-full p-2 text-lg text-mute hover:bg-brand-500/15 md:hidden" aria-label="Sign out">↪</button>
              </>
            ) : (
              <button onClick={onAccountOpen} className="rounded-xl border border-brand-100 bg-gradient-to-r from-brand-600 via-brand-700 to-gold-700 px-5 py-2 shadow-[0_16px_32px_-14px_rgba(194,65,12,0.55)] text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(13,148,136,0.8)] transition hover:brightness-110 active:scale-[0.98]">Sign in</button>
            )}
            <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-400/30 md:inline-flex">bKash ✓</span>
            <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-400/30 md:inline-flex">COD ✓</span>
            <motion.button whileTap={{ scale: 0.94 }} onClick={onCartOpen} className="relative rounded-xl border border-brand-100 bg-popblue-200 px-4 py-2.5 shadow-[0_16px_32px_-14px_rgba(194,65,12,0.55)] text-sm font-bold text-brand-800 shadow-[0_12px_24px_-14px_rgba(13,148,136,0.6)] ring-1 ring-gold-400/50 transition hover:bg-gold-300 active:scale-[0.98] sm:px-4">
              <span className="hidden sm:inline">🛒 Cart</span>
              <span className="sm:hidden">🛒</span>
              {cartCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-gold-600 text-xs font-black text-white ring-2 ring-white">{cartCount}</span>}
            </motion.button>
          </div>
        </div>
        <form
          className="mt-3 flex items-center gap-2 rounded-full border border-brand-100 bg-[#ffffff] shadow-[0_16px_32px_-14px_rgba(194,65,12,0.55)] p-1.5 pl-3 transition focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-100"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search for products"
            className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-ink outline-none placeholder:text-mute/70"
            aria-label="Search for products"
          />
          <button type="submit" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-gradient-to-br from-brand-500 via-popblue-500 to-gold-600 text-base text-white shadow-[0_0_16px_-4px_rgba(234,88,12,0.4)] transition hover:brightness-110 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none" aria-label="Search">🔍</button>
        </form>
      </div>
      <nav className="mt-3 border-t border-brand-400/15">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
          {CATEGORIES.map((c) => (
            <motion.button whileTap={{ scale: 0.96 }} key={c} onClick={() => { onCategoryChange(c); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}
              className={`whitespace-nowrap rounded-xl border-2 px-4 py-2 uppercase tracking-wide text-sm font-semibold transition active:scale-95 border ${category === c ? "border-transparent bg-gradient-to-r from-brand-500 to-gold-600 text-white shadow-[0_0_18px_-4px_rgba(234,88,12,0.4)]" : "border-brand-200 bg-white/80 text-mute hover:border-ink hover:text-brand-700"}`}>{c}</motion.button>
          ))}
        </div>
      </nav>
    </header>
  );
}
