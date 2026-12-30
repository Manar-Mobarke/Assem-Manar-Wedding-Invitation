"use client";

import { useEffect, useRef, useState } from "react";

interface ScratchCircleProps {
  value: string;
  label: string;
  ariaLabel: string;
  hasSparkle?: boolean;
  onReveal: () => void;
}

function ScratchCircle({ value, label, ariaLabel, hasSparkle = false, onReveal }: ScratchCircleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const scratchingRef = useRef(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#E5EAF2");
    grad.addColorStop(0.5, "#C5D0E0");
    grad.addColorStop(1, "#8A9BB5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 2;
    for (let i = -w; i < w * 2; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkReveal = () => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 16;
    for (let i = 3; i < data.length; i += 4 * step) {
      if (data[i] < 128) cleared++;
    }
    const totalSampled = data.length / (4 * step);
    if (cleared / totalSampled > 0.38) {
      revealedRef.current = true;
      setRevealed(true);
      onReveal();
    }
  };

  return (
    <div className="relative w-24 h-24 rounded-full border-2 border-outline bg-surface-elevated flex flex-col items-center justify-center shadow-sm overflow-hidden select-none">
      {hasSparkle && (
        <svg className="pointer-events-none absolute -top-1 -right-1 w-4 h-4 text-outline" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" />
        </svg>
      )}
      <span className="font-display text-headline-md text-on-surface">{value}</span>
      <span className="font-label text-label-sm text-on-surface-muted">{label}</span>
      <canvas
        ref={canvasRef}
        width={192}
        height={192}
        aria-label={ariaLabel}
        className={`scratch-canvas absolute inset-0 w-full h-full rounded-full ${revealed ? "revealed" : ""}`}
        onPointerDown={(e) => {
          scratchingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratchAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!scratchingRef.current) return;
          scratchAt(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          if (!scratchingRef.current) return;
          scratchingRef.current = false;
          checkReveal();
        }}
        onPointerCancel={() => {
          scratchingRef.current = false;
        }}
      />
    </div>
  );
}

export function ScratchReveal() {
  const [revealedCount, setRevealedCount] = useState(0);
  const handleReveal = () => setRevealedCount((c) => c + 1);

  return (
    <section id="scratch-section" className="relative z-10 w-full px-page-margin py-gutter-md flex flex-col items-center text-center gap-gutter-lg">
      <h2 className="font-headline text-headline-lg text-on-surface">
        اخدش لتكتشف موعدنا
      </h2>

      <div className="w-full flex items-center justify-center gap-gutter-md" dir="rtl">
        <ScratchCircle value="12" label="اليوم" ariaLabel="اخدش لاكتشاف اليوم" hasSparkle onReveal={handleReveal} />
        <ScratchCircle value="مارس" label="الشهر" ariaLabel="اخدش لاكتشاف الشهر" onReveal={handleReveal} />
        <ScratchCircle value="2027" label="السنة" ariaLabel="اخدش لاكتشاف السنة" onReveal={handleReveal} />
      </div>

      <p className="font-label text-label-sm text-on-surface-muted">
        {revealedCount >= 3
          ? "يسعدنا لقاؤكم يوم الجمعة 12 مارس 2027 🤍"
          : "مرر إصبعك أو المؤشر فوق الدوائر لكشف الموعد"}
      </p>
    </section>
  );
}
