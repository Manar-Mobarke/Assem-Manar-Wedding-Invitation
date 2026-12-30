"use client";

import { useState } from "react";

const VENUE_MAP_URL = "https://maps.app.goo.gl/39AB3E6HFvv1zwxk9";
const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("زفاف عاصم و منار") +
  "&dates=20270312T170000Z/20270312T220000Z" +
  "&location=" + encodeURIComponent("قاعة مالديفيا - " + VENUE_MAP_URL) +
  "&details=" + encodeURIComponent("يسعدنا حضوركم ومشاركتنا فرحتنا في ليلة العمر.");

function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aseem & Manar Wedding//AR",
    "BEGIN:VEVENT",
    "UID:aseem-manar-20270312@wedding",
    "DTSTAMP:20261230T180000Z",
    "DTSTART:20270312T170000Z",
    "DTEND:20270312T220000Z",
    "SUMMARY:زفاف عاصم و منار",
    "LOCATION:قاعة مالديفيا (" + VENUE_MAP_URL + ")",
    "DESCRIPTION:يسعدنا حضوركم ومشاركتنا فرحتنا في ليلة العمر.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "aseem-manar-wedding.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function VenueSection() {
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);

  return (
    <section id="details" className="relative z-10 w-full px-page-margin py-gutter-md">
      <div className="w-full rounded-t-full rounded-b-xl bg-surface-card border border-outline-variant px-gutter-lg pt-section pb-gutter-xl flex flex-col items-center text-center gap-gutter-md">
        <p className="font-title text-title-lg text-on-surface pt-gutter-sm">
          الجمعة 12 مارس 2027
        </p>
        <p className="font-body text-body-md text-on-surface-muted">
          الساعة: --:--
        </p>
        <h2 className="font-headline text-headline-md text-on-surface">
          قاعة مالديفيا
        </h2>

        <div className="w-full flex flex-col gap-gutter-sm mt-gutter-sm">
          <a
            href={VENUE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg border border-outline transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.5" />
            </svg>
            <span>موقع القاعة على الخريطة</span>
          </a>

          <button
            type="button"
            onClick={() => setShowCalendarOptions((v) => !v)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-elevated text-on-surface font-label text-label-md border border-outline-variant transition-colors duration-state-change hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <svg className="w-4 h-4 text-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>أضف الموعد للتقويم</span>
          </button>

          {showCalendarOptions && (
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-gutter-sm py-gutter-sm rounded-full bg-surface-elevated text-on-surface font-label text-label-sm border border-outline-variant hover:border-outline transition-colors"
              >
                Google Calendar
              </a>
              <button
                type="button"
                onClick={downloadIcs}
                className="inline-flex items-center justify-center px-gutter-sm py-gutter-sm rounded-full bg-surface-elevated text-on-surface font-label text-label-sm border border-outline-variant hover:border-outline transition-colors"
              >
                Apple / Outlook (.ics)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
