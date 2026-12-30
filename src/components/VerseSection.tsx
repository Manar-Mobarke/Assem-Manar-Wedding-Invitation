export function VerseSection() {
  return (
    <section id="verse" className="relative z-10 w-full px-page-margin py-gutter-md">
      <article className="w-full rounded-xl bg-surface-card border border-outline-variant px-gutter-lg py-gutter-xl flex flex-col items-center text-center gap-gutter-md">
        <svg className="w-10 h-10 text-outline" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1" />
          <rect x="14" y="14" width="12" height="12" transform="rotate(45 20 20)" stroke="currentColor" strokeWidth="1" />
        </svg>

        <p className="font-body text-body-lg text-on-surface leading-relaxed text-balance">
          ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾
        </p>

        <p className="font-body text-body-lg text-on-surface-muted text-pretty pt-gutter-xs">
          بقلوبٍ يملؤها الفرح، نتشرف بدعوتكم لمشاركتنا ليلة العمر
        </p>

        <p className="font-couple text-couple-md text-on-surface py-gutter-xs">
          عاصم و منار
        </p>

        <p className="font-label text-label-md text-on-surface-muted">
          وبحضوركم تكتمل فرحتنا
        </p>
      </article>
    </section>
  );
}
