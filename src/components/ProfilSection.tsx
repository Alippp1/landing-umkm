import Image from "next/image";
import { siteConfig } from "@/lib/config";

export default function ProfilSection() {
  const { profil } = siteConfig;

  return (
    <section
      id="profil"
      className="py-28 px-6"
      style={{ background: "var(--bg-muted)" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">✦ {profil.badge}</span>
          <h2
            className="font-serif text-[clamp(2rem,4.5vw,3rem)] leading-[1.2] max-w-xl mx-auto"
            style={{ color: "var(--text-primary)" }}
          >
            {profil.title}
          </h2>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-2 gap-10 items-start mb-14">
          {/* Image */}
          <div
            className="card aspect-[4/5] relative overflow-hidden"
            style={{ background: "var(--bg-accent)" }}
          >
            {profil.imageSrc ? (
              <Image
                src={profil.imageSrc}
                alt={profil.imageAlt}
                fill
                className="object-cover rounded-[1.5rem]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <svg
                  className="w-12 h-12 opacity-30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text-hint)"
                  strokeWidth="1"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <p
                  className="text-[12px] uppercase tracking-widest"
                  style={{ color: "var(--text-hint)" }}
                >
                  Foto Produk / Tim
                </p>
              </div>
            )}
          </div>

          {/* Text */}
          <div className="flex flex-col gap-6">
            {profil.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[16px] leading-[1.85]"
                style={{ color: "var(--text-secondary)" }}
              >
                {p}
              </p>
            ))}

            {/* Value cards */}
            <div className="flex flex-col gap-3 mt-2">
              {profil.values.map((v) => (
                <div
                  key={v.title}
                  className="card flex items-start gap-4 p-4 !rounded-2xl hover:-translate-y-0.5"
                >
                  <span className="text-2xl mt-0.5">{v.icon}</span>
                  <div>
                    <p
                      className="text-[14px] font-semibold mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {v.title}
                    </p>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {profil.stats.map((s) => (
            <div
              key={s.label}
              className="card text-center py-7 px-4 hover:-translate-y-1"
            >
              <div
                className="font-serif text-[2.25rem] font-bold leading-none mb-2"
                style={{ color: "var(--sage)" }}
              >
                {s.value}
              </div>
              <div
                className="text-[12px] uppercase tracking-wider"
                style={{ color: "var(--text-secondary)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
