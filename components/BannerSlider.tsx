"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Slide = {
  id: string;
  image: string; // "/images/banner/banner1.jpg"
  badge?: string;
  title: string;
  desc?: string;
  cta1?: { label: string; href?: string; onClick?: () => void };
  cta2?: { label: string; href?: string; onClick?: () => void };
};

export default function BannerSlider({
  slides,
  autoMs = 4500,
  heightClass = "h-72",
}: {
  slides: Slide[];
  autoMs?: number;
  heightClass?: string;
}) {
  const safeSlides = useMemo(() => slides.filter(Boolean), [slides]);
  const [idx, setIdx] = useState(0);
  const hovering = useRef(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  const go = (next: number) => {
    const n = safeSlides.length;
    if (n === 0) return;
    setIdx(((next % n) + n) % n);
  };

  const next = () => go(idx + 1);
  const prev = () => go(idx - 1);

  useEffect(() => {
    if (safeSlides.length <= 1) return;

    const tick = () => {
      if (!hovering.current) next();
    };

    timer.current = setInterval(tick, autoMs);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, autoMs, safeSlides.length]);

  // Keyboard: left/right
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  if (safeSlides.length === 0) return null;

  const s = safeSlides[idx];

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border ${heightClass}`}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
    >
      {/* Image */}
      <img
        src={s.image}
        alt={s.title}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Content overlay (like your sample) */}
<div className="absolute inset-0 flex items-center">
  <div className="px-6 md:px-10 w-full">
    <div className="max-w-xl text-white drop-shadow">
      {s.badge && (
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          {s.badge}
        </div>
      )}

      <h3 className="mt-4 max-w-[520px] text-2xl md:text-4xl font-extrabold leading-[1.05] tracking-tight">
        {s.title}
      </h3>

      {s.desc && (
        <p className="mt-3 text-sm md:text-base text-white/85">
          {s.desc}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {s.cta1 && (
          <button
            onClick={s.cta1.onClick}
            className="rounded-xl bg-white text-black px-4 py-2 text-sm font-semibold hover:bg-gray-100"
          >
            {s.cta1.label}
          </button>
        )}
        {s.cta2 && (
          <button
            onClick={s.cta2.onClick}
            className="rounded-xl bg-black/30 text-white px-4 py-2 text-sm font-semibold hover:bg-black/40 backdrop-blur"
          >
            {s.cta2.label}
          </button>
        )}
      </div>
    </div>
  </div>
</div>

      {/* Prev/Next */}
      {safeSlides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 hover:bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow"
            aria-label="Previous slide"
            title="Trước"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 hover:bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow"
            aria-label="Next slide"
            title="Sau"
          >
            ›
          </button>
        </>
      )}

      {/* Dots */}
      {safeSlides.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
          {safeSlides.map((_, i) => (
            <button
              key={_.id}
              onClick={() => go(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === idx ? "bg-white" : "bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${i + 1}`}
              title={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}