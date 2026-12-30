"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export function RsvpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(0);
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      return;
    }
    setNameError(false);

    try {
      localStorage.setItem(
        "wedding_rsvp_latest",
        JSON.stringify({
          name: trimmed,
          attending,
          guests: attending ? guests : 0,
          message: message.trim(),
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors in private browsing
    }

    router.push("/thank-you");
  };

  return (
    <section id="rsvp" className="relative z-10 w-full px-page-margin pb-section">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full rounded-xl bg-surface-card border border-outline-variant px-gutter-lg py-gutter-xl flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col items-center text-center gap-gutter-xs pb-gutter-xs">
          <svg className="w-10 h-8 text-outline" viewBox="0 0 48 40" fill="none" aria-hidden="true">
            <rect x="5" y="9" width="38" height="24" rx="4" stroke="currentColor" strokeWidth="1.25" />
            <path d="M6 11 L24 23 L42 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 className="font-headline text-headline-lg text-on-surface">
            تأكيد الحضور
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-xs text-right">
          <label htmlFor="guest-name" className="font-label text-label-md text-on-surface">
            الاسم
          </label>
          <input
            id="guest-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError && e.target.value.trim()) setNameError(false);
            }}
            placeholder="الاسم"
            className="w-full rounded-lg border border-outline-variant bg-surface-elevated px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted/60 focus:border-outline focus:outline-none focus:ring-1 focus:ring-outline"
          />
          {nameError && (
            <span className="font-label text-label-sm text-red-700">
              يرجى كتابة الاسم قبل الإرسال
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <button
            type="button"
            onClick={() => setAttending(true)}
            className={`rounded-lg border px-gutter-sm py-gutter-md font-label text-label-md text-center transition-colors duration-state-change ${
              attending
                ? "border-outline bg-primary text-on-primary"
                : "border-outline-variant bg-surface-elevated text-on-surface"
            }`}
          >
            سأحضر بإذن الله
          </button>
          <button
            type="button"
            onClick={() => setAttending(false)}
            className={`rounded-lg border px-gutter-sm py-gutter-md font-label text-label-md text-center transition-colors duration-state-change ${
              !attending
                ? "border-outline bg-primary text-on-primary"
                : "border-outline-variant bg-surface-elevated text-on-surface"
            }`}
          >
            للأسف لن أتمكن من الحضور
          </button>
        </div>

        <div
          className={`rounded-lg border border-outline-variant bg-surface-elevated px-gutter-md py-gutter-sm flex items-center justify-between transition-opacity ${
            attending ? "opacity-100" : "opacity-45 pointer-events-none"
          }`}
        >
          <span className="font-label text-label-md text-on-surface">عدد المرافقين</span>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(10, g + 1))}
              aria-label="زيادة عدد المرافقين"
              className="w-8 h-8 rounded-full bg-surface-card text-on-surface font-title text-title-md flex items-center justify-center hover:bg-outline-variant transition-colors"
            >
              +
            </button>
            <span className="font-title text-title-md text-on-surface min-w-[20px] text-center">
              {guests}
            </span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(0, g - 1))}
              aria-label="إنقاص عدد المرافقين"
              className="w-8 h-8 rounded-full bg-surface-card text-on-surface font-title text-title-md flex items-center justify-center hover:bg-outline-variant transition-colors"
            >
              -
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs text-right">
          <label htmlFor="guest-message" className="font-label text-label-md text-on-surface">
            كلمة للعروسين
          </label>
          <textarea
            id="guest-message"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="كلمة للعروسين"
            className="w-full rounded-lg border border-outline-variant bg-surface-elevated px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted/60 focus:border-outline focus:outline-none focus:ring-1 focus:ring-outline"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-gutter-xs inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg border border-outline transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
        >
          إرسال
        </button>
      </form>
    </section>
  );
}
