import Image from "next/image";
import { WHY } from "@/data/general";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, FeatureGrid, Gallery, Hero, JsonLd, SecHead } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMeta({
  path: "/tentang-kami",
  title: "Tentang ARVANTA EQUIPMENT: Penyedia Rental Alat Berat",
  description:
    "ARVANTA EQUIPMENT adalah penyedia jasa sewa alat berat untuk proyek konstruksi, industri, dan pergudangan di seluruh Indonesia. Kenali layanan kami.",
  image: "/assets/tentang-kami/gambar1.jpg",
  keywords: ["tentang ARVANTA EQUIPMENT", "perusahaan rental alat berat", "penyedia sewa alat berat", "jasa rental alat berat Indonesia"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Tentang Kami", path: "/tentang-kami" }])} />
      <Hero image="/assets/tentang-kami/gambar1.jpg" alt="Ilustrasi excavator kuning di lokasi proyek saat senja" crumbs={[{ name: "Beranda", href: "/" }, { name: "Tentang Kami" }]} h1={<>Tentang <em>ARVANTA EQUIPMENT</em></>} sub="Penyedia jasa sewa alat berat yang berfokus membantu proyek berjalan lebih lancar melalui konsultasi yang jelas dan penawaran yang transparan." small>
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin mengenal layanan Anda lebih jauh." label="Hubungi Kami" size="lg" pulse />
      </Hero>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Siapa Kami</span>
            <h2>Mitra Rental Alat Berat untuk Proyek Anda</h2>
            <p className="lead">ARVANTA EQUIPMENT adalah penyedia jasa sewa dan rental alat berat untuk kebutuhan proyek konstruksi, infrastruktur, industri, pertambangan, pergudangan, dan pekerjaan lapangan di seluruh Indonesia.</p>
            <p className="lead">Kami percaya penyewa alat berat berhak mendapat informasi yang jelas: alat apa yang cocok, apa yang perlu disiapkan, dan bagaimana prosesnya. Karena itu kami mengutamakan konsultasi di awal dan penawaran yang terbuka.</p>
          </div>
          <Reveal><div className="media"><Image src="/assets/tentang-kami/gambar2.jpg" alt="Ilustrasi forklift kuning di area kerja" width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" /><span className="tag">Foto ilustrasi</span></div></Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Nilai Kerja" title="Cara Kami Bekerja" center />
          <FeatureGrid items={[
            { icon: "chat", title: "Komunikasi Terbuka", text: "Kebutuhan, ketersediaan, dan ketentuan dijelaskan dengan bahasa yang mudah dipahami." },
            { icon: "shield", title: "Keselamatan Utama", text: "Kami mengingatkan ketentuan K3, operator, dan persiapan lokasi pada setiap konsultasi." },
            { icon: "doc", title: "Informasi Akurat", text: "Kami tidak menjanjikan hal yang belum dapat dipastikan; spesifikasi dan ketersediaan dikonfirmasi per kebutuhan." },
          ]} />
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Keunggulan" title="Alasan Proyek Memilih Kami" center />
          <FeatureGrid items={WHY} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Visual" title="Ragam Alat yang Kami Layani" />
          <Gallery folder="tentang-kami" from={2} count={5} alts={["Ilustrasi forklift", "Ilustrasi crane", "Ilustrasi wheel loader", "Ilustrasi bulldozer", "Ilustrasi gedung dan helm proyek"]} />
        </div>
      </section>

      <section className="section"><CtaBand title="Mari Bicarakan Proyek Anda" text="Hubungi kami untuk berkonsultasi dan mendapatkan penawaran sewa alat berat." image="/assets/tentang-kami/gambar3.jpg" message="Halo ARVANTA EQUIPMENT, saya ingin berdiskusi mengenai proyek saya." /></section>
    </>
  );
}
