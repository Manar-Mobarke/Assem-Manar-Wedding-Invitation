import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundPattern } from "@/components/BackgroundPattern";
import { ThankYouCard } from "@/components/ThankYouCard";

export const metadata: Metadata = {
  title: "شكر وامتنان — دعوة زفاف عاصم و منار",
};

export default function ThankYouPage() {
  return (
    <main className="relative w-full max-w-md mx-auto min-h-screen flex flex-col justify-between overflow-hidden py-gutter-xl text-center">
      <BackgroundPattern />

      <div className="relative z-10 w-full flex flex-col items-center px-page-margin pt-gutter-md" aria-hidden="true">
        <svg className="w-28 h-8 text-outline" viewBox="0 0 112 32" fill="none">
          <line x1="8" y1="16" x2="44" y2="16" stroke="currentColor" strokeWidth="1" />
          <rect x="51" y="11" width="10" height="10" transform="rotate(45 56 16)" stroke="currentColor" strokeWidth="1" />
          <line x1="68" y1="16" x2="104" y2="16" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <ThankYouCard />

      <div className="relative z-10 w-full px-page-margin flex flex-col items-center gap-gutter-md pb-gutter-md">
        <Link
          href="/"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg border border-outline transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
          </svg>
          <span>العودة إلى الدعوة</span>
        </Link>
      </div>
    </main>
  );
}
