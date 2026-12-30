"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2027-03-12T19:00:00+02:00").getTime();

function computeTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTimeLeft(computeTimeLeft());
    const id = setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { value: pad(timeLeft.days), label: "يوم" },
    { value: pad(timeLeft.hours), label: "ساعة" },
    { value: pad(timeLeft.minutes), label: "دقيقة" },
    { value: pad(timeLeft.seconds), label: "ثانية" },
  ];

  return (
    <section id="countdown-section" className="relative z-10 w-full flex flex-col items-center gap-gutter-md pb-gutter-lg">
      <svg className="w-full h-14 overflow-visible" viewBox="0 0 400 56" fill="none" aria-hidden="true">
        <path d="M0 10 Q100 38 200 18 Q300 0 400 16" stroke="#8A9BB5" strokeWidth="1.2" fill="none" />
        {[
          { cx: 45, cy: 21, cls: "bulb-twinkle-a" },
          { cx: 105, cy: 26, cls: "bulb-twinkle-b" },
          { cx: 170, cy: 23, cls: "bulb-twinkle-a" },
          { cx: 235, cy: 14, cls: "bulb-twinkle-b" },
          { cx: 300, cy: 11, cls: "bulb-twinkle-a" },
          { cx: 360, cy: 14, cls: "bulb-twinkle-b" },
        ].map((b) => (
          <g key={b.cx} className={b.cls}>
            <circle cx={b.cx} cy={b.cy} r="9" fill="#FDE68A" fillOpacity="0.35" />
            <circle cx={b.cx} cy={b.cy} r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.6" />
          </g>
        ))}
      </svg>

      <div className="w-full px-page-margin grid grid-cols-4 gap-gutter-sm text-center" dir="rtl">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-surface-card border border-outline-variant py-gutter-md px-gutter-xs flex flex-col items-center"
          >
            <span className="font-display text-headline-md text-on-surface">{item.value}</span>
            <span className="font-label text-label-sm text-on-surface-muted">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
