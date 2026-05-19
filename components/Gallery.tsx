const images = [
  { src: "/images/b8d04ba0-9116-4809-b9a5-8081b082c611.jpg",   alt: "En pista — rayos de sol",         span: "col-span-2 row-span-2" },
  { src: "/images/ee2e456c-446e-4e4e-a6f9-26ac18d016c8.jpg",   alt: "Duelo mano a mano",               span: "" },
  { src: "/images/26c3c7ca-f2fe-4def-83db-583847b3cb2f.jpg",   alt: "Kart #9 en acción",               span: "" },
  { src: "/images/0226e4a2-62d6-4a7f-a7f6-34d9c988bc4f.jpg",   alt: "Kart rojo — detalle",             span: "" },
  { src: "/images/IMG_2190.jpg",                                alt: "Preparación pre-carrera",         span: "" },
  { src: "/images/0ab11f6e-6c6f-4f36-b63c-e1a44760b16e.jpg",   alt: "Formación en pista",              span: "col-span-2" },
];

const gradients = [
  "from-green-900/40 to-black",
  "from-red-900/30 to-black",
  "from-black to-green-900/30",
  "from-black to-red-900/30",
  "from-green-900/30 to-black",
  "from-red-900/40 to-black",
];

export default function Gallery() {
  return (
    <>
      <div className="checkered h-3 opacity-60" />
      <section id="galeria" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <p
              className="text-red-500 text-sm uppercase tracking-[0.3em] font-semibold mb-4"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              Nuestros momentos
            </p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
              GALERÍA
            </h2>
            <div className="flex items-center justify-center gap-0 mx-auto w-40 h-4 overflow-hidden opacity-60">
              <div className="flex-1 h-full checkered-bw" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]">
            {images.map((img, i) => (
              <div
                key={img.src}
                className={`relative overflow-hidden group bg-[#111] ${img.span}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${img.src}')` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} flex items-center justify-center`}>
                  <span
                    className="text-white/5 font-black text-4xl"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                  >
                    LRR
                  </span>
                </div>

                {/* Hover border — alterna verde/rojo */}
                <div
                  className={`absolute inset-0 border opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                    i % 2 === 0 ? "border-green-500/40" : "border-red-600/40"
                  }`}
                />
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p
                    className="text-white text-sm font-semibold uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                  >
                    {img.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="checkered h-3 opacity-60" />
    </>
  );
}
