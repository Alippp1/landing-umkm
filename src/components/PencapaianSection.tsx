import { siteConfig } from "@/lib/config";

export default function PencapaianSection() {
  const { pencapaian } = siteConfig;

  return (
    <section id="pencapaian" className="py-28 px-6" style={{ background: "var(--bg-page)" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">✦ {pencapaian.badge}</span>
          <h2
            className="font-serif text-[clamp(2rem,4.5vw,3rem)] leading-[1.2] mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {pencapaian.title}
          </h2>
          <p className="text-[15px] max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
            {pencapaian.subtitle}
          </p>
        </div>

        {/* Big stat cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          {pencapaian.bigStats.map((s) => (
            <div
              key={s.label}
              className="card text-center py-10 px-6 hover:-translate-y-1"
              style={{
                background: s.color === "blush" ? "var(--blush-light)" : "var(--sage-light)",
              }}
            >
              <div
                className="font-serif text-[3.25rem] font-bold leading-none mb-3"
                style={{ color: s.color === "blush" ? "var(--blush)" : "var(--sage-dark)" }}
              >
                {s.value}
              </div>
              <div
                className="text-[13px] uppercase tracking-wider font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="card p-8 md:p-10">
          <p
            className="text-[12px] uppercase tracking-[0.12em] font-medium mb-8"
            style={{ color: "var(--text-hint)" }}
          >
            Perjalanan Kami
          </p>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-[38px] top-3 bottom-3 w-px"
              style={{ background: "var(--border)" }}
            />

            <div className="flex flex-col gap-8">
              {pencapaian.timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-6 relative">
                  {/* Dot + emoji */}
                  <div
                    className="w-[52px] h-[52px] rounded-full flex items-center justify-center text-xl shrink-0 z-10"
                    style={{
                      background: "var(--bg-card)",
                      border: "2px solid var(--sage-light)",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    {item.emoji}
                  </div>

                  <div className="pt-2 pb-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className="text-[12px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--sage)" }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <h4
                      className="text-[15px] font-semibold mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h4>
                    <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {item.desc}
                    </p>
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
