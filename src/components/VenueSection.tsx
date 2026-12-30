export function VenueSection() {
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
        <a
          href="https://maps.google.com/?q=قاعة+مالديفيا"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg border border-outline transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
            <circle cx="12" cy="11" r="2.5" />
          </svg>
          <span>موقع القاعة على الخريطة</span>
        </a>
      </div>
    </section>
  );
}
