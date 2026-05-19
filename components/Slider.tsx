"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type Slide =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string };

const slides: Slide[] = [
  { type: "image", src: "/images/44de96e9-e185-4c64-80d0-d23b1cd6d91c.jpg",   alt: "Kart #128 — carrera" },
  { type: "video", src: "/images/IMG_2268.mov",                                poster: "/images/43548c91-8bd6-4cd4-86a6-122aa707763f.jpg" },
  { type: "image", src: "/images/808314fc-9fe4-4427-bc03-40c7265abc6d.jpg",   alt: "Duelo en la curva" },
  { type: "image", src: "/images/2418e9f6-f196-4cc9-8e1f-20f33178bcb5.jpg",   alt: "Karts en acción" },
  { type: "image", src: "/images/346fe97f-7ae8-4062-ab80-9d08e817ebc9.jpg",   alt: "Tres karts en curva" },
  { type: "image", src: "/images/ed89bcad-44a5-446f-a217-e8bebb23e1e1.jpg",   alt: "Lucha en la pista" },
  { type: "image", src: "/images/d51c7746-6c42-450e-82e2-04e347389f5b.jpg",   alt: "Tomando la curva" },
  { type: "image", src: "/images/0a52f6f9-0696-4a52-b497-4a849aa93a1e.jpg",   alt: "Kart rojo listo" },
];

const AUTO_ADVANCE_MS = 5000;

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-advance (pausa en slides de video para que termine)
  useEffect(() => {
    if (paused) return;
    const slide = slides[current];
    const delay = slide.type === "video" ? 12000 : AUTO_ADVANCE_MS;
    timerRef.current = setTimeout(next, delay);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, paused, next]);

  // Reproducir video cuando su slide es activo
  useEffect(() => {
    if (slides[current].type === "video" && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [current]);

  return (
    <section className="relative w-full overflow-hidden bg-black" style={{ height: "65vh", minHeight: "400px", marginTop: "64px" }}>
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {slide.type === "image" ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.src}')` }}
            />
          ) : (
            <video
              ref={i === current ? videoRef : undefined}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              playsInline
              loop={false}
              poster={slide.poster}
              onEnded={next}
            >
              <source src={slide.src} type="video/mp4" />
              <source src={slide.src} type="video/quicktime" />
            </video>
          )}

          {/* Overlay sutil */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />

          {/* Caption */}
          {slide.type === "image" && (
            <div className="absolute bottom-16 left-8 sm:left-16">
              <p
                className="text-white/80 text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {slide.alt}
              </p>
            </div>
          )}
        </div>
      ))}

      {/* Checkered strip top */}
      <div className="absolute top-0 left-0 right-0 z-20 checkered h-2 opacity-60" />

      {/* Flechas */}
      <button
        onClick={prev}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-black/50 hover:bg-black/80 border border-white/20 hover:border-white/50 flex items-center justify-center text-white transition-all"
        aria-label="Anterior"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-black/50 hover:bg-black/80 border border-white/20 hover:border-white/50 flex items-center justify-center text-white transition-all"
        aria-label="Siguiente"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 ${
              i === current
                ? "w-6 h-2 bg-green-500"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          >
            {/* video indicator */}
            {slide.type === "video" && i !== current && (
              <span className="sr-only">Video</span>
            )}
          </button>
        ))}
      </div>

      {/* Indicador de video */}
      {slides[current].type === "video" && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/50 px-2 py-1">
          <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <span className="text-white/70 text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-rajdhani)" }}>
            Video
          </span>
        </div>
      )}

      {/* Checkered strip bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 checkered h-2 opacity-60" />
    </section>
  );
}
