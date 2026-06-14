import { siteConfig } from "@/lib/config";

export default function HeroSection() {
  const { hero, whatsapp } = siteConfig;

  return (
    <section
      id="beranda"
      className="min-h-screen flex items-center pt-28 pb-20 px-6 relative overflow-hidden"
    >
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--sage-light) 0%, transparent 70%)",
          transform: "translate(30%, -20%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--blush-light) 0%, transparent 70%)",
          transform: "translate(-30%, 20%)",
        }}
      />

      <div className="max-w-5xl mx-auto w-full relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <div className="section-badge mb-6">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1
              className="font-serif text-[clamp(2.8rem,6.5vw,4.5rem)] leading-[1.1] mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              {hero.headline.split("\n").map((line, i) => (
                <span key={i}>
                  {i === 1 ? (
                    <em
                      className="not-italic"
                      style={{ color: "var(--sage)" }}
                    >
                      {line}
                    </em>
                  ) : (
                    line
                  )}
                  {i < 2 && <br />}
                </span>
              ))}
            </h1>

            <p
              className="text-[16px] leading-[1.85] mb-9 max-w-[400px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#profil" className="btn-primary">
                {hero.ctaPrimary}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                {hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right — decorative card stack */}
          <div className="relative flex justify-center md:justify-end">
            {/* Main image card */}
            <div
              className="card w-64 h-80 flex items-center justify-center relative"
              style={{ background: "var(--bg-accent)" }}
            >
              <div className="text-center" style={{ color: "var(--text-hint)" }}>
                <svg
                  className="w-12 h-12 mx-auto mb-3 opacity-40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <p className="text-[12px] tracking-wide uppercase opacity-50">
                  Foto Produk
                </p>
              </div>

              {/* Floating mini-cards */}
              {hero.floatingCards.map((fc, i) => (
                <div
                  key={i}
                  className="card absolute flex items-center gap-2 px-3 py-2 text-[13px] font-medium"
                  style={{
                    boxShadow: "var(--shadow-md)",
                    color: "var(--text-primary)",
                    top: i === 0 ? "-18px" : i === 1 ? "30%" : undefined,
                    bottom: i === 2 ? "-18px" : undefined,
                    left: i === 1 ? "-70px" : undefined,
                    right: i === 0 ? "10px" : i === 2 ? "10px" : undefined,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>{fc.icon}</span>
                  <span>{fc.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
