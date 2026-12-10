import { PRODUCTS } from "@/data/products";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { Hero, JsonLd, ProductGrid, SecHead, CtaBand, FeatureGrid } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";

export const metadata = buildMeta({
  path: "/produk",
  title: "Produk dan Armada Sewa Alat Berat Lengkap | ARVANTA EQUIPMENT",
  description:
    "Katalog 10 kategori sewa alat berat: forklift, crane, excavator, bulldozer, roller, bore pile, skylift, loader, grader, dump truck. Tanya via WhatsApp.",
  image: "/assets/beranda/gambar3.jpg",
  keywords: ["produk alat berat", "armada rental alat berat", "katalog sewa alat berat", "daftar alat berat untuk disewa", "sewa alat berat"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Produk / Armada", path: "/produk" }])} />
      <Hero image="/assets/beranda/gambar3.jpg" alt="Ilustrasi bulldozer kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Produk / Armada" }]} h1={<>Produk dan <em>Armada</em> Sewa Alat Berat</>} sub="Pilih dari 10 kategori alat berat untuk konstruksi, infrastruktur, industri, dan pergudangan. Setiap alat memiliki halaman khusus berisi panduan dan FAQ." small>
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai armada alat berat." label="Tanya Armada via WhatsApp" size="lg" pulse />
      </Hero>
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Katalog" title="Daftar Alat Berat yang Dapat Disewa" lead="Ketersediaan unit, spesifikasi, dan skema sewa dikonfirmasi saat Anda menghubungi kami." center />
          <ProductGrid items={PRODUCTS} cols={5} />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Bingung Memilih?" title="Tidak Yakin Alat Mana yang Anda Butuhkan?" lead="Ceritakan pekerjaan Anda, kami bantu arahkan jenis alatnya." center />
          <FeatureGrid items={[
            { icon: "excavator", title: "Menggali & memuat", text: "Excavator, wheel loader, dan dump truck untuk pekerjaan tanah dan material." },
            { icon: "crane", title: "Mengangkat & memasang", text: "Crane, skylift, dan forklift untuk pengangkatan dan pekerjaan di ketinggian." },
            { icon: "roller", title: "Meratakan & memadatkan", text: "Bulldozer, motor grader, dan roller untuk lahan dan jalan." },
          ]} />
        </div>
      </section>
      <section className="section"><CtaBand title="Butuh Rekomendasi Alat? Chat Kami" text="Sebutkan jenis pekerjaan dan lokasi proyek, kami bantu cek unit yang sesuai." image="/assets/beranda/gambar6.jpg" message="Halo ARVANTA EQUIPMENT, saya butuh rekomendasi alat berat untuk pekerjaan ..." /></section>
    </>
  );
}
