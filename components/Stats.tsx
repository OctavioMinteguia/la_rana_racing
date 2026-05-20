const stats = [
  { value: "10+", label: "Años en pista" },
  { value: "50+", label: "Pilotos formados" },
  { value: "20+", label: "Campeonatos" },
  { value: "100%", label: "Dedicación" },
];

export default function Stats() {
  return (
    <>
      <div
        className="checkered-bw h-6"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <section className="bg-[#111] py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`text-center ${
                  i < stats.length - 1 ? "lg:border-r lg:border-white/10" : ""
                }`}
              >
                <div
                  className={`text-4xl sm:text-5xl font-black mb-1 ${
                    i % 2 === 0 ? "text-green-500" : "text-red-500"
                  }`}
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  {s.value}
                </div>
                <div
                  className="text-gray-400 text-sm uppercase tracking-widest font-semibold"
                  style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
