// Konfigurasi utama website. Ubah di sini, bukan di banyak tempat.
export const SITE = {
  name: "ARVANTA EQUIPMENT",
  tagline: "Heavy Equipment Rental",
  // GANTI dengan domain Anda setelah domain aktif (atau set env NEXT_PUBLIC_SITE_URL di Vercel).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arvantaequipment.com").replace(/\/$/, ""),
  whatsappLocal: "081385253051",
  whatsappIntl: "6281385253051",
  // Data perusahaan: ISI SETELAH diverifikasi. Selama kosong, bagian ini TIDAK ditampilkan di website.
  email: "",
  address: "",
  openingHours: "",
  legalInfo: "", // contoh: "PT ... | NIB ..." (hanya jika benar)
  // Opsional: isi setelah akun Google dibuat
  googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
};

export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Produk / Armada" },
  { href: "/layanan", label: "Layanan" },
  { href: "/area-layanan", label: "Area Layanan" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/artikel", label: "Artikel" },
  { href: "/kontak", label: "Kontak" },
];

export const IMG_NOTE =
  "Gambar pada website ini adalah ilustrasi. Unit, spesifikasi, dan ketersediaan aktual dikonfirmasi saat penawaran.";
