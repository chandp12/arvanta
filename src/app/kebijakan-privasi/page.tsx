import { buildMeta } from "@/lib/seo";
import { Hero } from "@/components/Blocks";
import { SITE } from "@/lib/site";

export const metadata = buildMeta({
  path: "/kebijakan-privasi",
  title: "Kebijakan Privasi | ARVANTA EQUIPMENT",
  description: "Kebijakan privasi ARVANTA EQUIPMENT: informasi apa yang kami terima, bagaimana digunakan, dan hak Anda sebagai pengunjung website.",
  image: "/assets/kebijakan-privasi/gambar1.jpg",
});

export default function Page() {
  return (
    <>
      <Hero image="/assets/kebijakan-privasi/gambar1.jpg" alt="Ilustrasi alat berat di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Kebijakan Privasi" }]} h1="Kebijakan Privasi" sub="Cara kami menangani informasi yang Anda berikan saat menggunakan website ini." small />
      <section className="section">
        <div className="container prose">
          <p className="meta">Terakhir diperbarui: 10 Desember 2026</p>
          <h2>Informasi yang kami terima</h2>
          <p>Website {SITE.name} tidak meminta Anda membuat akun. Bila Anda mengisi formulir kontak, informasi tersebut dirangkai menjadi pesan dan dikirim melalui WhatsApp atas tindakan Anda sendiri. Data yang Anda tulis dalam percakapan WhatsApp mengikuti kebijakan WhatsApp.</p>
          <h2>Penggunaan informasi</h2>
          <p>Informasi yang Anda kirim kami gunakan untuk menanggapi pertanyaan, mengonfirmasi ketersediaan unit, dan menyusun penawaran sewa alat berat.</p>
          <h2>Analitik dan cookie</h2>
          <p>Website dapat menggunakan layanan analitik (misalnya Google Analytics) untuk memahami penggunaan website secara agregat. Anda dapat membatasi cookie melalui pengaturan peramban Anda.</p>
          <h2>Berbagi informasi</h2>
          <p>Kami tidak menjual informasi pribadi Anda. Informasi hanya dibagikan bila diperlukan untuk menjalankan layanan sewa yang Anda minta atau bila diwajibkan oleh hukum.</p>
          <h2>Hak Anda</h2>
          <p>Anda dapat meminta kami menghapus atau memperbaiki informasi yang pernah Anda kirimkan dengan menghubungi kami melalui WhatsApp {SITE.whatsappLocal}.</p>
          <h2>Perubahan kebijakan</h2>
          <p>Kebijakan ini dapat diperbarui sewaktu-waktu. Tanggal pembaruan terakhir tertera di bagian atas halaman.</p>
        </div>
      </section>
    </>
  );
}
