const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "TELEMETRÍA y ANÁLISIS DE DATOS",
    description: "Entrenamiento personalizado con pilotos y técnicos experimentados. Analizamos tu estilo de conducción y trabajamos en tus puntos débiles para que llegues al podio.",
    accent: "green",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Preparación de Kart",
    description: "Preparación completa de kart. Puesta a punto de chasis, preparación de motor y atención en pista para que tu máquina responda al 100% en cada circuito.",
    accent: "red",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Gestión de Temporada",
    description: "Planificamos y gestionamos tu temporada completa: logística, preparación, armado y análisis de resultados para maximizar tu rendimiento.",
    accent: "green",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Desarrollo de Pilotos",
    description: "Programa de desarrollo para jóvenes promesas. Con ayuda de adquisición de datos trabajamos en tu desarrollo para mejorar el desempeño en pista y acompañamos con un plan de carrera a largo plazo.",
    accent: "red",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-red-500 text-sm uppercase tracking-[0.3em] font-semibold mb-4"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Lo que hacemos
          </p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            NUESTROS <span className="text-green-500">SERVICIOS</span>
          </h2>
          {/* Checkered divider decorativo */}
          <div className="flex items-center justify-center gap-0 mx-auto w-40 h-4 overflow-hidden opacity-60">
            <div className="flex-1 h-full checkered-bw" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-[#111] border border-white/5 p-8 hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  s.accent === "green"
                    ? "bg-gradient-to-r from-transparent via-green-500 to-transparent"
                    : "bg-gradient-to-r from-transparent via-red-600 to-transparent"
                }`}
              />

              <div className={`mb-6 ${s.accent === "green" ? "text-green-500" : "text-red-500"}`}>
                {s.icon}
              </div>
              <h3
                className="text-white font-bold uppercase tracking-wider mb-3"
                style={{ fontFamily: "var(--font-orbitron)", fontSize: "0.9rem" }}
              >
                {s.title}
              </h3>
              <p
                className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {s.description}
              </p>

              <div
                className={`absolute bottom-4 right-4 w-6 h-6 border-b border-r transition-colors ${
                  s.accent === "green"
                    ? "border-green-500/20 group-hover:border-green-500/60"
                    : "border-red-600/20 group-hover:border-red-600/60"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
