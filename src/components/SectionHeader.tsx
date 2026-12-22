"use client";

import Reveal from "./Reveal";

type SectionHeaderProps = {
  accent: string;
  rest: string;
  subtitle?: string;
  showViewAll?: boolean;
};

export default function SectionHeader({ accent, rest, subtitle, showViewAll = true }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-3 text-[1.65rem] font-black leading-tight tracking-tight text-ink sm:text-[2rem]">
            <span className="starburst pop-bob relative inline-flex h-10 w-10 shrink-0 items-center justify-center" aria-hidden>
              <span className="text-sm font-black">★</span>
            </span>
            <span><span className="bg-gradient-to-r from-brand-600 to-popblue-700 bg-clip-text text-transparent">{accent}</span> {rest}</span>
          </h2>
          {subtitle && <p className="mt-2.5 text-[15px] leading-relaxed text-mute">{subtitle}</p>}
          <span aria-hidden className="mt-3 flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] rotate-45 bg-brand-600" />
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] rotate-45 bg-popblue-700" />
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] rotate-45 bg-gold-600" />
            <span className="zigzag ml-1 w-40" />
          </span>
        </div>
        {showViewAll && (
          <button
            onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full border-2 border-brand-800 bg-brand-700 shadow-[0_16px_32px_-14px_rgba(162,28,175,0.55)] px-6 py-2.5 text-sm font-black text-white shadow-[0_12px_28px_-10px_rgba(162,28,175,0.45)] transition hover:-translate-y-0.5 hover:bg-popblue-700 hover:shadow-[0_18px_32px_-10px_rgba(162,28,175,0.5)] active:translate-y-0"
          >
            All Products →
          </button>
        )}
      </div>
    </Reveal>
  );
}
