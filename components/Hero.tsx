import Image from "next/image";

const WA_NUMBER = "5492345404999";

const speedLines = [
  { top: "20%", delay: "0s", duration: "3.5s" },
  { top: "35%", delay: "0.8s", duration: "2.8s" },
  { top: "50%", delay: "1.5s", duration: "4s" },
  { top: "65%", delay: "0.3s", duration: "3.2s" },
  { top: "80%", delay: "1.1s", duration: "2.5s" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video de fondo — agregar public/videos/hero.mp4 */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-45"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
        <source src="/videos/hero.webm" type="video/webm" />
      </video>

      {/* Foto fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/images/43548c91-8bd6-4cd4-86a6-122aa707763f.jpg')" }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

      {/* Speed lines verdes */}
      {speedLines.map((line, i) => (
        <div
          key={i}
          className="speed-line"
          style={{ top: line.top, animationDelay: line.delay, animationDuration: line.duration }}
        />
      ))}

      {/* Checkered accent — franja inferior decorativa */}
      <div className="absolute bottom-32 left-0 right-0 checkered-divider opacity-30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span
              className="text-gray-300 text-xs uppercase tracking-[0.3em] font-semibold"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              Equipo de Karting Profesional
            </span>
          </div>

          {/* Logo grande en hero */}
          <div className="animate-fade-in-up-delay-1 mb-6">
            <Image
              src="/images/logo-rana-transparent.png"
              alt="La Rana Racing"
              width={520}
              height={180}
              className="object-contain"
              priority
            />
          </div>

          {/* Separator */}
          <div className="animate-fade-in-up-delay-2 flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-white/30" />
            <div className="h-3 w-3 checkered-bw opacity-80" />
            <div className="h-px w-8 bg-white/30" />
            <p
              className="text-gray-300 text-base sm:text-xl font-semibold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              Velocidad · Pasión · Competencia
            </p>
          </div>

          {/* Description */}
          <p
            className="animate-fade-in-up-delay-2 text-gray-400 text-lg sm:text-xl leading-relaxed max-w-xl mb-10"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Formamos los pilotos del mañana. Si querés competir al más alto
            nivel, La Rana Racing es tu equipo.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hola!%20Me%20interesa%20sumarme%20a%20La%20Rana%20Racing.`}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-green inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-black px-8 py-4 uppercase tracking-widest text-sm transition-all"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Unirte al equipo
            </a>
            <a
              href="#nosotros"
              className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-red-500 text-white hover:text-red-400 font-bold px-8 py-4 uppercase tracking-widest text-sm transition-all"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              Conocer más
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-500 text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-rajdhani)" }}>
          Scroll
        </span>
        <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
