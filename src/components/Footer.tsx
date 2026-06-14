import { siteConfig } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t px-6 py-8"
      style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span
          className="font-serif text-[17px]"
          style={{ color: "var(--text-primary)" }}
        >
          {siteConfig.name}
        </span>
        <span className="text-[13px]" style={{ color: "var(--text-hint)" }}>
          © {year} {siteConfig.name}. Semua hak dilindungi.
        </span>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-wa-link text-[13px] font-medium transition-colors"
        >
          Chat WhatsApp →
        </a>
      </div>
    </footer>
  );
}
