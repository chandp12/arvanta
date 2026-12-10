import { buildMeta } from "@/lib/seo";
import { Hero } from "@/components/Blocks";
import { SITE } from "@/lib/site";

export const metadata = buildMeta({
  path: "/syarat-ketentuan",
  title: "Syarat dan Ketentuan | ARVANTA EQUIPMENT",
  description: "Syarat dan ketentuan penggunaan website dan proses penawaran sewa alat berat ARVANTA EQUIPMENT.",
  image: "/assets/syarat-ketentuan/gambar1.jpg",
});

export default function Page() {
  return (
    <>
      <Hero image="/assets/syarat-ketentuan/gambar1.jpg" alt="Ilustrasi crane kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Syarat dan Ketentuan" }]} h1="Syarat dan Ketentuan" sub="Ketentuan umum penggunaan website dan proses penawaran." small />
      <section className="section">
        <div className="container prose">
          <p className="meta">Terakhir diperbarui: 10 Desember 2026</p>
          <h2>Informasi di website</h2>
          <p>Konten di website {SITE.name} bersifat informasi umum. Gambar adalah ilustrasi, bukan armada aktual. Spesifikasi, ketersediaan unit, dan harga hanya berlaku sesuai penawaran tertulis yang kami berikan.</p>
          <h2>Penawaran dan kesepakatan</h2>
          <p>Permintaan yang dikirim melalui website atau WhatsApp bukan merupakan perjanjian sewa. Perjanjian terjadi setelah detail unit, durasi, biaya, dan ketentuan disepakati kedua pihak.</p>
          <h2>Ketentuan sewa</h2>
          <p>Skema sewa, tanggung jawab operator, mobilisasi, keselamatan kerja, dan ketentuan lain dituangkan dalam penawaran atau perjanjian yang disepakati untuk setiap proyek.</p>
          <h2>Keselamatan kerja</h2>
          <p>Penyewa bertanggung jawab memastikan lokasi kerja dan personel memenuhi ketentuan keselamatan yang berlaku.</p>
          <h2>Perubahan</h2>
          <p>Ketentuan dapat diperbarui sewaktu-waktu. Pertanyaan dapat disampaikan melalui WhatsApp {SITE.whatsappLocal}.</p>
          <p className="notice">Catatan pemilik: teks legal ini bersifat umum. Sebaiknya ditinjau oleh penasihat hukum sebelum peluncuran.</p>
        </div>
      </section>
    </>
  );
}
