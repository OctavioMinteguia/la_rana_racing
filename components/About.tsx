const stats = [
  { value: "10+", label: "Años de experiencia", color: "green" },
  { value: "50+", label: "Pilotos formados", color: "red" },
  { value: "20+", label: "Campeonatos", color: "green" },
  { value: "100%", label: "Compromiso", color: "red" },
];

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div
              className="relative aspect-[4/3] overflow-hidden flex items-center justify-center"
              style={{
                backgroundImage: "url('/images/IMG_2189.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "#111",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-transparent" />
            </div>
            {/* Corner accents — verde y rojo */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-green-500" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-red-600" />
            {/* Checkered strip lateral */}
            <div className="absolute top-0 bottom-0 -left-3 w-3 checkered opacity-50" />
          </div>

          {/* Content */}
          <div>
            <p
              className="text-red-500 text-sm uppercase tracking-[0.3em] font-semibold mb-4"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              ¿Quiénes somos?
            </p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              PASIÓN POR
              <br />
              <span className="text-green-500">EL KARTING</span>
            </h2>
            <div
              className="space-y-4 text-gray-400 text-base sm:text-lg leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              <p>
                La Rana Racing es un equipo de karting con base en
                <span className="text-white font-semibold"> Chivilcoy, Buenos Aires</span>.
                Desde nuestro taller, preparamos y acompañamos a cada piloto con
                dedicación total, desde los ajustes técnicos hasta la estrategia
                de carrera.
              </p>
              <p>
                Competimos en la categoría{" "}
                <span className="text-green-400 font-semibold">KDO — Karting del Oeste</span>,
                con fechas en Chivilcoy y San Andrés de Giles, y también en la
                categoría{" "}
                <span className="text-red-400 font-semibold">ZNPRO</span> en Zárate.
                Si buscás un equipo serio para desarrollar tu carrera, La Rana Racing es tu lugar.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className={s.color === "green" ? "racing-border-green" : "racing-border-red"}
                >
                  <div
                    className={`text-3xl sm:text-4xl font-black ${
                      s.color === "green" ? "text-green-500" : "text-red-500"
                    }`}
                    style={{ fontFamily: "var(--font-orbitron)" }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="text-gray-400 text-sm uppercase tracking-wider mt-1"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
