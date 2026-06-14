# 🌿 Template Landing Page UMKM v2 — Soft Minimal
### Next.js 14 + TypeScript + Tailwind CSS + Dark Mode

Landing page single-page UMKM dengan desain soft minimal — rounded, bersih, dan friendly. Dilengkapi toggle dark/light mode bawaan.

---

## ✨ Fitur

- **Dark / Light Mode** — toggle di navbar, tersimpan otomatis ke localStorage
- **3 Section** — Beranda (Hero) · Profil Usaha · Pencapaian & Timeline
- **Soft Minimal Design** — rounded corners, pastel tones, subtle shadows
- **1 file konfigurasi** — semua konten di `src/lib/config.ts`
- **Responsive** — mobile-first, tampil baik di semua ukuran layar
- **SEO Ready** — metadata & Open Graph siap pakai
- **TypeScript** — kode aman & mudah dikembangkan

## 🛠️ Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)

---

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

```bash
# Build production
npm run build && npm start
```

---

## ✏️ Kustomisasi Konten

Edit **satu file** saja:

```
src/lib/config.ts
```

```ts
export const siteConfig = {
  name: "Nama UMKM Kamu",
  tagline: "Tagline usaha kamu",
  whatsapp: "6281234567890",     // tanpa + dan spasi

  hero: {
    badge: "✦ Produk Lokal Indonesia",
    headline: "Baris pertama\nbaris kedua\nbaris ketiga.",
    // ...
    floatingCards: [
      { icon: "🌿", label: "Bahan Alami" },
      // ...
    ],
  },

  profil: {
    imageSrc: "/foto-produk.jpg", // taruh di /public
    values: [
      { icon: "🌱", title: "Judul", desc: "Deskripsi singkat." },
    ],
    stats: [
      { value: "6+", label: "Tahun Berdiri" },
    ],
  },

  pencapaian: {
    bigStats: [
      { value: "500+", label: "Pelanggan", color: "sage" }, // "sage" atau "blush"
    ],
    timeline: [
      { year: "2018", emoji: "🌱", title: "Judul", desc: "Deskripsi." },
    ],
  },
};
```

---

## 🌙 Dark / Light Mode

Toggle ada di **navbar kanan atas** (desktop) dan di sebelah hamburger menu (mobile).

Preferensi tersimpan otomatis di `localStorage`. Deteksi otomatis dari sistem operasi pengguna saat pertama buka.

Untuk kustomisasi warna dark/light mode, edit CSS variables di:
```
src/app/globals.css
```

```css
:root {           /* Light mode */
  --sage: #7C9E8F;
  --bg-page: #FAFAF8;
  /* ... */
}
.dark {           /* Dark mode */
  --sage: #7EC8A8;
  --bg-page: #16181C;
  /* ... */
}
```

---

## 🖼️ Menambah Foto

1. Taruh gambar di `/public/` (contoh: `foto-produk.jpg`)
2. Edit `config.ts`:
```ts
profil: {
  imageSrc: "/foto-produk.jpg",
  imageAlt: "Deskripsi foto",
}
```

---

## 🌐 Deploy ke Vercel

```bash
# Via CLI
npx vercel

# Atau push ke GitHub → import di vercel.com
```

---

## 📁 Struktur File

```
umkm-v2/
├── src/
│   ├── app/
│   │   ├── globals.css           ← CSS variables light/dark + base styles
│   │   ├── layout.tsx            ← Root layout + ThemeProvider
│   │   └── page.tsx              ← Halaman utama
│   ├── components/
│   │   ├── ThemeProvider.tsx     ← Context dark/light mode
│   │   ├── ThemeToggle.tsx       ← Tombol toggle (toggle switch)
│   │   ├── Navbar.tsx            ← Navigasi + toggle
│   │   ├── HeroSection.tsx       ← Beranda + floating cards
│   │   ├── ProfilSection.tsx     ← Profil + value cards + stats
│   │   ├── PencapaianSection.tsx ← Big stats + timeline
│   │   └── Footer.tsx
│   └── lib/
│       └── config.ts             ⭐ EDIT INI UNTUK GANTI KONTEN
├── public/                       ← Taruh gambar di sini
├── tailwind.config.ts
└── package.json
```

---

## 📞 Support

**WhatsApp:** [wa.me/62xxxxxxxxxx](https://wa.me/62xxxxxxxxxx)

---

*Template v2 — Soft Minimal Edition · Next.js + TypeScript*
