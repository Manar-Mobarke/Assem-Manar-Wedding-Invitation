"use client";

import { useEffect, useState } from "react";

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M58 6H34C24 6 18 12 18 20C18 25 22 28 26 26C29 24.5 29 20 26 19C23 18 21 20 22 22" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M58 6V30C58 40 52 46 44 46C39 46 36 42 38 38C39.5 35 44 35 45 38C46 41 44 43 42 42" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M58 6L46 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <circle cx="44" cy="20" r="2" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function FloralSpray({ mirrored = false }: { mirrored?: boolean }) {
  const spray = (
    <>
      <path d="M116 4C94 12 76 28 58 50" stroke="#7E9F8E" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M116 14C96 28 84 48 76 74" stroke="#7E9F8E" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="92" cy="18" rx="9" ry="5.5" transform="rotate(-25 92 18)" fill="#B6D0C4" fillOpacity="0.75" stroke="#7E9F8E" strokeWidth="0.7" />
      <ellipse cx="76" cy="30" rx="8.5" ry="5.2" transform="rotate(-40 76 30)" fill="#9EBFAE" fillOpacity="0.75" stroke="#7E9F8E" strokeWidth="0.7" />
      <ellipse cx="64" cy="46" rx="7.5" ry="4.5" transform="rotate(-55 64 46)" fill="#B6D0C4" fillOpacity="0.75" stroke="#7E9F8E" strokeWidth="0.7" />
      <ellipse cx="102" cy="34" rx="8" ry="5" transform="rotate(20 102 34)" fill="#C9DED4" fillOpacity="0.75" stroke="#7E9F8E" strokeWidth="0.7" />
      <ellipse cx="90" cy="52" rx="7.5" ry="4.8" transform="rotate(15 90 52)" fill="#9EBFAE" fillOpacity="0.75" stroke="#7E9F8E" strokeWidth="0.7" />
      <ellipse cx="80" cy="68" rx="6.5" ry="4" transform="rotate(10 80 68)" fill="#B6D0C4" fillOpacity="0.7" stroke="#7E9F8E" strokeWidth="0.7" />
      <g transform="translate(104, 14)">
        <circle cx="0" cy="0" r="8" fill="#FAF6EE" stroke="#CBBFA8" strokeWidth="0.8" />
        <path d="M-4 -1C-2 -4 3 -4 4 0C4 3 0 5 -3 3C-5 1 -3 -2 0 -1" stroke="#B8A98E" strokeWidth="0.9" fill="none" />
      </g>
      <g transform="translate(94, 24)">
        <circle cx="0" cy="0" r="6" fill="#FDFBF7" stroke="#CBBFA8" strokeWidth="0.7" />
        <path d="M-3 -1C-1 -3 2 -3 3 0C3 2 0 3 -2 2" stroke="#B8A98E" strokeWidth="0.8" fill="none" />
      </g>
    </>
  );

  return (
    <svg
      className={`${mirrored ? "floral-sway-left left-0" : "floral-sway-right right-0"} pointer-events-none absolute top-0 w-24 h-24 sm:w-28 sm:h-28 z-0 opacity-90`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      {mirrored ? <g transform="translate(120, 0) scale(-1, 1)">{spray}</g> : spray}
    </svg>
  );
}

function Butterfly({ className, color = "#3F72AF" }: { className: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 28" fill="none" aria-hidden="true">
      <g className="butterfly-wings">
        <path
          d="M16 13C13 6 4 3 3 9C2 14 9 16 15 15C10 17 5 21 8 24C11 27 15 21 16 16Z"
          fill={color}
          fillOpacity="0.32"
          stroke={color}
          strokeWidth="1"
        />
        <path
          d="M16 13C19 6 28 3 29 9C30 14 23 16 17 15C22 17 27 21 24 24C21 27 17 21 16 16Z"
          fill={color}
          fillOpacity="0.32"
          stroke={color}
          strokeWidth="1"
        />
      </g>
      <line x1="16" y1="9" x2="16" y2="21" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 9C14.5 6.5 13 6 12 6.5M16 9C17.5 6.5 19 6 20 6.5" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

interface CoverSectionProps {
  onOpen: () => void;
}

export function CoverSection({ onOpen }: CoverSectionProps) {
  const [windowOpen, setWindowOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setWindowOpen(true), 220);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="cover" className="relative z-10 h-[100dvh] w-full box-border p-3 sm:p-gutter-md flex flex-col overflow-hidden">
      <div className="relative flex-1 w-full min-h-0 min-w-0 border border-outline/50 rounded-lg p-gutter-xs flex flex-col">
        <div className="relative flex-1 w-full min-h-0 min-w-0 border border-outline-variant rounded-md flex flex-col items-center justify-between overflow-hidden px-gutter-md py-4 sm:py-gutter-md text-center gap-2 sm:gap-gutter-sm">
          <CornerOrnament className="pointer-events-none absolute top-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12 text-outline" />
          <CornerOrnament className="pointer-events-none absolute top-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12 text-outline -scale-x-100" />
          <CornerOrnament className="pointer-events-none absolute bottom-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12 text-outline -scale-y-100" />
          <CornerOrnament className="pointer-events-none absolute bottom-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12 text-outline -scale-x-100 -scale-y-100" />

          <FloralSpray />
          <FloralSpray mirrored />

          <div className="relative z-10 w-full flex flex-col items-center gap-1 pt-1 shrink-0">
            <svg className="w-10 h-7 sm:w-12 sm:h-8 text-outline" viewBox="0 0 56 36" fill="none" aria-hidden="true">
              <circle cx="21" cy="18" r="11" stroke="currentColor" strokeWidth="1.25" />
              <circle cx="35" cy="18" r="11" stroke="currentColor" strokeWidth="1.25" />
            </svg>
            <span className="font-label text-label-md sm:text-label-lg text-on-surface-muted tracking-wide">
              دعوة زفاف
            </span>
            <h1 className="font-couple text-couple-lg-mobile md:text-couple-lg text-on-surface text-balance leading-tight">
              عاصم و منار
            </h1>
            <div className="w-12 h-px bg-outline-variant mt-1" aria-hidden="true" />
          </div>

          {/* Animated Arched Window + Emerging Bride & Groom + Fluttering Butterflies */}
          <div className="relative z-10 w-full min-h-0 flex-1 flex items-center justify-center py-1">
            <div
              className="relative h-full max-h-[280px] sm:max-h-[310px] aspect-[4/5] flex items-center justify-center"
              style={{ perspective: "900px" }}
            >
              {/* Outer Arch Window Frame */}
              <div className="relative w-full h-full rounded-t-full rounded-b-xl border border-outline-variant/80 bg-surface-card/35 overflow-hidden flex items-center justify-center p-2 shadow-inner">
                {/* Couple emerging smoothly as window opens */}
                <div
                  className={`relative z-10 w-full h-full flex items-center justify-center transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-300 ${
                    windowOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-75 translate-y-5"
                  }`}
                >
                  <img
                    src="/assets/couple.png"
                    alt="عاصم ومنار"
                    className="couple-float max-h-full w-auto max-w-full object-contain rounded-md mix-blend-multiply"
                  />
                </div>

                {/* Left Window Shutter */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 rounded-tl-full border-r border-outline/40 bg-gradient-to-br from-surface-card via-foil-light to-surface-card/95 transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformOrigin: "left center",
                    transform: windowOpen ? "rotateY(-108deg)" : "rotateY(0deg)",
                    opacity: windowOpen ? 0 : 1,
                  }}
                >
                  <div className="w-full h-full border border-outline-variant/60 rounded-tl-full m-1 flex items-center justify-end pr-2">
                    <span className="w-1.5 h-5 rounded-full bg-outline/40" />
                  </div>
                </div>

                {/* Right Window Shutter */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20 rounded-tr-full border-l border-outline/40 bg-gradient-to-bl from-surface-card via-foil-light to-surface-card/95 transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformOrigin: "right center",
                    transform: windowOpen ? "rotateY(108deg)" : "rotateY(0deg)",
                    opacity: windowOpen ? 0 : 1,
                  }}
                >
                  <div className="w-full h-full border border-outline-variant/60 rounded-tr-full m-1 flex items-center justify-start pl-2">
                    <span className="w-1.5 h-5 rounded-full bg-outline/40" />
                  </div>
                </div>
              </div>

              {/* Moving Butterflies */}
              {windowOpen && (
                <>
                  <Butterfly
                    color="#3F72AF"
                    className="butterfly-path-a pointer-events-none absolute -top-2 right-1 w-7 h-7 z-30"
                  />
                  <Butterfly
                    color="#8A9BB5"
                    className="butterfly-path-b pointer-events-none absolute top-8 -left-2 w-6 h-6 z-30"
                  />
                  <Butterfly
                    color="#3F72AF"
                    className="butterfly-path-c pointer-events-none absolute bottom-10 -right-2 w-5 h-5 z-30"
                  />
                </>
              )}
            </div>
          </div>

          <div className="relative z-10 pb-1 shrink-0">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 sm:py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg border border-outline transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
            >
              <span>افتح الدعوة</span>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
