// ============================================================
//  KONFIGURASI UTAMA — Edit file ini untuk kustomisasi konten
// ============================================================

export const siteConfig = {
  name: "Nama UMKM",
  tagline: "Produk lokal, dibuat dengan hati.",
  description:
    "Kami hadir dengan semangat menghadirkan produk berkualitas tinggi yang ramah lingkungan untuk kehidupan sehari-hari Anda.",
  location: "Jakarta, Indonesia",
  berdiriSejak: "2018",
  whatsapp: "6281234567890",
  email: "halo@namaUMKM.com",
  instagram: "@namaUMKM",

  hero: {
    badge: "✦ Produk Lokal Indonesia",
    headline: "Dibuat dengan\nhati, untuk\nkehidupan Anda.",
    subtitle:
      "Setiap produk kami dirancang penuh perhatian — dari bahan pilihan hingga detail kecil yang membuat perbedaan nyata.",
    ctaPrimary: "Lihat Profil Kami",
    ctaSecondary: "Chat WhatsApp",
    floatingCards: [
      { icon: "🌿", label: "Bahan Alami" },
      { icon: "⭐", label: "4.9 Rating" },
      { icon: "🚀", label: "500+ Pelanggan" },
    ],
  },

  profil: {
    badge: "Profil Usaha",
    title: "Cerita di balik setiap produk kami.",
    paragraphs: [
      "Nama UMKM lahir dari kecintaan mendalam terhadap produk berkualitas yang terjangkau. Kami percaya bahwa setiap orang berhak mendapatkan yang terbaik.",
      "Dengan tim kecil yang berdedikasi, kami memastikan setiap produk melewati standar kualitas yang ketat sebelum sampai ke tangan Anda.",
    ],
    values: [
      { icon: "🌱", title: "Berkelanjutan", desc: "Bahan ramah lingkungan dari sumber lokal terpercaya." },
      { icon: "💛", title: "Penuh Cinta", desc: "Setiap produk dibuat dengan perhatian dan dedikasi penuh." },
      { icon: "🤝", title: "Transparan", desc: "Proses produksi terbuka dan jujur untuk pelanggan kami." },
    ],
    imageSrc: null,
    imageAlt: "Foto produk atau tim kami",
    stats: [
      { value: "6+", label: "Tahun Pengalaman" },
      { value: "500+", label: "Pelanggan Puas" },
      { value: "12+", label: "Varian Produk" },
      { value: "4.9", label: "Rating Rata-rata" },
    ],
  },

  pencapaian: {
    badge: "Pencapaian",
    title: "Perjalanan yang membanggakan.",
    subtitle:
      "Setiap angka mewakili kepercayaan yang Anda berikan kepada kami.",
    timeline: [
      {
        year: "2018",
        emoji: "🌱",
        title: "Awal Berdiri",
        desc: "Memulai dari rumah dengan semangat besar dan modal kecil.",
      },
      {
        year: "2020",
        emoji: "📱",
        title: "Go Digital",
        desc: "Masuk Tokopedia & Shopee, penjualan tumbuh 3× dalam setahun.",
      },
      {
        year: "2022",
        emoji: "🏆",
        title: "Penghargaan",
        desc: "Meraih UMKM Terbaik dari Dinas Koperasi setempat.",
      },
      {
        year: "2024",
        emoji: "🚀",
        title: "Ekspansi",
        desc: "Tim berkembang, lini produk baru diluncurkan.",
      },
    ],
    bigStats: [
      { value: "500+", label: "Pelanggan Aktif", color: "sage" },
      { value: "4.9★", label: "Rating Kepuasan", color: "blush" },
      { value: "3×", label: "Penghargaan", color: "sage" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
