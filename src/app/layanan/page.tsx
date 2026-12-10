import Image from "next/image";
import { SERVICES, INDUSTRIES } from "@/data/general";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, FeatureGrid, Gallery, Hero, JsonLd, SecHead, Steps } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMeta({
  path: "/layanan",
  title: "Layanan Rental Alat Berat untuk Proyek | ARVANTA EQUIPMENT",
  description:
    "Layanan rental alat berat ARVANTA EQUIPMENT: konsultasi alat, penawaran, koordinasi pengiriman, dan arahan persiapan lokasi di seluruh Indonesia.",
  image: "/assets/layanan/gambar1.jpg",
  keywords: ["layanan rental alat berat", "jasa sewa alat berat", "sewa alat berat proyek", "konsultasi alat berat", "mobilisasi alat berat"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Layanan", path: "/layanan" }])} />
      <Hero image="/assets/layanan/gambar1.jpg" alt="Ilustrasi excavator kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Layanan" }]} h1={<>Layanan <em>Rental Alat Berat</em> dari Konsultasi hingga Pengerjaan</>} sub="Kami mendampingi Anda mulai dari memilih alat, mengonfirmasi ketersediaan, menyusun penawaran, hingga koordinasi pengiriman ke lokasi proyek." small>
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai layanan rental alat berat." label="Konsultasi Layanan" size="lg" pulse />
      </Hero>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Apa yang Kami Berikan" title="Layanan ARVANTA EQUIPMENT" lead="Setiap layanan dirancang agar proses sewa alat berat Anda lebih mudah, jelas, dan terencana." center />
          <FeatureGrid items={SERVICES} />
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Reveal><div className="media"><Image src="/assets/layanan/gambar2.jpg" alt="Ilustrasi crane kuning untuk pekerjaan pengangkatan" width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" loading="lazy" /><span className="tag">Foto ilustrasi</span></div></Reveal>
          <div>
            <span className="eyebrow">Pendekatan Kami</span>
            <h2>Sewa Alat Berat Tanpa Menebak-nebak</h2>
            <p className="lead">Banyak kendala proyek berawal dari alat yang kurang sesuai atau informasi yang kurang lengkap. Kami mengajak Anda berdiskusi lebih dulu tentang beban, jarak, medan, dan jadwal agar unit yang ditawarkan relevan.</p>
            <p className="lead">Hasilnya, penawaran lebih jelas dan keputusan Anda lebih yakin. Semua detail seperti spesifikasi, skema sewa, dan operator dikonfirmasi sebelum kesepakatan.</p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Alur" title="Proses Layanan Sewa Alat Berat" center />
          <Steps />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Sektor" title="Industri dan Proyek yang Kami Layani" center />
          <FeatureGrid items={INDUSTRIES} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Galeri" title="Beragam Alat untuk Beragam Layanan" />
          <Gallery folder="layanan" from={2} count={5} alts={["Ilustrasi crane", "Ilustrasi forklift", "Ilustrasi dump truck", "Ilustrasi wheel loader", "Ilustrasi ikon layanan alat berat"]} />
        </div>
      </section>

      <section className="section"><CtaBand title="Diskusikan Kebutuhan Layanan Anda" text="Tim kami siap membantu memilih alat dan menyusun penawaran sesuai proyek Anda." image="/assets/layanan/gambar5.jpg" message="Halo ARVANTA EQUIPMENT, saya ingin berdiskusi mengenai layanan rental alat berat untuk proyek ..." /></section>
    </>
  );
}
