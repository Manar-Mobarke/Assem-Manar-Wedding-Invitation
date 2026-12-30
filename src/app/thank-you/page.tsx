import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundPattern } from "@/components/BackgroundPattern";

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

      <section className="relative z-10 w-full px-page-margin py-gutter-md flex flex-col items-center">
        <div className="w-full rounded-t-full rounded-b-xl border border-outline bg-surface-card p-gutter-sm">
          <article className="w-full rounded-t-full rounded-b-lg border border-outline-variant bg-surface-elevated px-gutter-lg pt-section pb-gutter-xl flex flex-col items-center gap-gutter-md">
            <div className="relative flex items-center justify-center pt-gutter-sm" aria-hidden="true">
              <svg className="w-12 h-10 text-outline" viewBox="0 0 48 40" fill="none">
                <rect x="5" y="9" width="38" height="24" rx="4" stroke="currentColor" strokeWidth="1.25" />
                <path d="M6 11 L24 23 L42 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d="M24 18.5 C23.1 17.2 21 17.2 20.5 18.8 C20 20.2 21.6 21.6 24 23.3 C26.4 21.6 28 20.2 27.5 18.8 C27 17.2 24.9 17.2 24 18.5 Z"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
            </div>

            <h1 className="font-headline text-headline-lg text-on-surface text-balance">
              شكرًا لكم، وصلتنا رسالتكم 🤍
            </h1>

            <div className="w-12 h-px bg-outline-variant" aria-hidden="true" />

            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              يسعدنا تواصلكم ومشاركتنا فرحتنا، نلقاكم بكل حب في ليلة العمر
            </p>

            <p className="font-couple text-couple-md text-on-surface py-gutter-xs">
              عاصم و منار
            </p>

            <div className="w-full rounded-lg bg-surface-card border border-outline-variant px-gutter-md py-gutter-sm flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                الجمعة 12 مارس 2027
              </span>
              <span className="font-label text-label-sm text-on-surface-muted">
                قاعة مالديفيا
              </span>
            </div>
          </article>
        </div>
      </section>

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
