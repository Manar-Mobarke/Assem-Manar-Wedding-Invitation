"use client";

import { useEffect, useState } from "react";

interface StoredRsvp {
  name?: string;
  attending?: boolean;
  guests?: number;
}

export function ThankYouCard() {
  const [rsvp, setRsvp] = useState<StoredRsvp | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("wedding_rsvp_latest");
      if (raw) {
        setRsvp(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const guestName = rsvp?.name?.trim();
  const isAttending = rsvp?.attending !== false;
  const totalPeople = isAttending && typeof rsvp?.guests === "number" ? rsvp.guests + 1 : 0;

  return (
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
            {guestName ? `شكرًا لك يا ${guestName}، وصلتنا رسالتك 🤍` : "شكرًا لكم، وصلتنا رسالتكم 🤍"}
          </h1>

          <div className="w-12 h-px bg-outline-variant" aria-hidden="true" />

          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            {isAttending
              ? "يسعدنا تواصلكم ومشاركتنا فرحتنا، نلقاكم بكل حب في ليلة العمر"
              : "شكرًا لمشاركتنا مشاعركم الطيبة، كنتُم معنا بقلوبكم في ليلة العمر"}
          </p>

          {/* {guestName && isAttending && totalPeople > 0 && (
            <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-card border border-outline-variant font-label text-label-sm text-on-surface">
              تم تأكيد الحضور ({totalPeople === 1 ? "شخص واحد" : `${totalPeople} أفراد`})
            </span>
          )} */}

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
  );
}
