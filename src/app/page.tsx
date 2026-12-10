import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { GENERAL_FAQ, INDUSTRIES, REGIONS, WHY } from "@/data/general";
import { buildMeta } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { WaButton } from "@/components/Wa";
import { Reveal } from "@/components/Reveal";
import { CtaBand, Faq, FeatureGrid, Gallery, Hero, Marquee, ProductGrid, SecHead, Steps } from "@/components/Blocks";

export const metadata = buildMeta({
  path: "/",
  title: "Sewa Alat Berat Seluruh Indonesia | ARVANTA EQUIPMENT",
  description:
    "Sewa dan rental alat berat seluruh Indonesia: forklift, crane, excavator, dump truck, dan lainnya. Konsultasi dan minta penawaran via WhatsApp.",
  keywords: ["sewa alat berat", "rental alat berat", "sewa alat berat Indonesia", "rental alat berat proyek konstruksi", "sewa forklift", "sewa crane", "sewa excavator", "sewa dump truck", "ARVANTA EQUIPMENT"],
});

export default function Home() {
  return (
    <>
      <Hero
        image="/assets/beranda/gambar1.jpg"
        alt="Ilustrasi excavator kuning bekerja di lokasi proyek saat senja"
        badge="Heavy Equipment Rental · Seluruh Indonesia"
        h1={<>Sewa Alat Berat <em>Profesional</em> untuk Proyek di Seluruh Indonesia</>}
        sub="Rental forklift, crane, excavator, bulldozer, dump truck, dan 5 alat berat lainnya untuk konstruksi, infrastruktur, industri, pertambangan, dan pergudangan. Konsultasi kebutuhan dan minta penawaran langsung via WhatsApp."
      >
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin konsultasi dan minta penawaran sewa alat berat untuk lokasi ..." label="Minta Penawaran via WhatsApp" size="xl" pulse />
        <Link href="/produk" className="btn btn-ghost btn-lg">Lihat Armada</Link>
      </Hero>

      <div className="trust">
        <div className="container grid" style={{ gap: 0 }}>
          {[
            { i: "box", t: "10 Kategori Alat Berat", s: "Satu pintu untuk banyak kebutuhan" },
            { i: "map", t: "Layanan Seluruh Indonesia", s: "Ketersediaan dikonfirmasi per lokasi" },
            { i: "chat", t: "Konsultasi via WhatsApp", s: "Cepat, langsung ke tim kami" },
            { i: "doc", t: "Penawaran Transparan", s: "Unit, skema, dan ketentuan jelas" },
          ].map((x) => (
            <div key={x.t} className="item"><Icon name={x.i} size={34} /><div>{x.t}<small>{x.s}</small></div></div>
          ))}
        </div>
      </div>
      <Marquee />

      <section className="section" id="armada">
        <div className="container">
          <SecHead eyebrow="Katalog Armada" title="10 Kategori Sewa Alat Berat untuk Berbagai Proyek" lead="Pilih alat sesuai pekerjaan Anda. Setiap kategori memiliki halaman khusus berisi kegunaan, panduan memilih, alur sewa, dan FAQ." center />
          <ProductGrid items={PRODUCTS} cols={5} />
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <span className="eyebrow">Tentang Layanan Kami</span>
            <h2>Rental Alat Berat yang Membantu Proyek Anda Bergerak</h2>
            <p className="lead">ARVANTA EQUIPMENT menyediakan jasa sewa alat berat untuk kebutuhan proyek konstruksi, infrastruktur, industri, dan pergudangan. Kami membantu Anda memilih jenis alat yang sesuai, mengonfirmasi ketersediaan, lalu menyusun penawaran yang jelas.</p>
            <p className="lead">Dari galian dengan excavator, pengangkatan dengan crane, hingga bongkar muat dengan forklift, setiap kebutuhan dibahas secara langsung agar Anda tidak perlu menebak spesifikasi.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/tentang-kami" className="btn btn-dark btn-lg">Kenali Kami</Link>
              <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa alat berat." label="Tanya via WhatsApp" />
            </div>
          </div>
          <Reveal><div className="media"><Image src="/assets/beranda/gambar2.jpg" alt="Ilustrasi crane kuning di area proyek konstruksi" width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" loading="lazy" /><span className="tag">Foto ilustrasi</span></div></Reveal>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Keunggulan" title="Alasan Memilih ARVANTA EQUIPMENT" lead="Manfaat nyata yang Anda dapatkan saat menyewa alat berat bersama kami." center />
          <FeatureGrid items={WHY} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Industri yang Dilayani" title="Solusi Sewa Alat Berat untuk Berbagai Jenis Proyek" center />
          <FeatureGrid items={INDUSTRIES} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Alur Pemesanan" title="5 Langkah Mudah Sewa Alat Berat" lead="Dari konsultasi hingga unit tiba di lokasi, prosesnya jelas dan terstruktur." center />
          <Steps />
          <div className="center" style={{ marginTop: 40 }}>
            <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin memulai konsultasi sewa alat berat." label="Mulai Konsultasi Sekarang" size="xl" pulse />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Galeri Ilustrasi" title="Beragam Alat Berat untuk Setiap Kebutuhan" lead="Visualisasi armada yang dapat Anda konsultasikan." />
          <Gallery folder="beranda" from={3} count={5} alts={["Ilustrasi bulldozer kuning di lokasi proyek", "Ilustrasi forklift kuning membawa pallet", "Ilustrasi dump truck kuning bak besar", "Ilustrasi wheel loader kuning", "Ilustrasi skylift dengan platform kerja"]} />
        </div>
      </section>

      <section className="section dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Area Layanan</span>
            <h2>Melayani Permintaan Sewa Alat Berat dari Seluruh Indonesia</h2>
            <p className="lead">Pilih wilayah proyek Anda, lalu konsultasikan ketersediaan unit dan mobilisasi langsung via WhatsApp. Halaman khusus kota akan kami tambahkan bertahap.</p>
            <div className="chips" style={{ marginBottom: 22 }}>
              {REGIONS.map((r) => (
                <a key={r} className="chip" href={waLink(`Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa alat berat untuk proyek di wilayah ${r}.`)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18} /> {r}</a>
              ))}
            </div>
            <Link href="/area-layanan" className="btn btn-y btn-lg">Lihat Area Layanan</Link>
          </div>
          <Reveal><div className="media"><Image src="/assets/beranda/gambar9.jpg" alt="Ilustrasi motor grader meratakan jalan proyek" width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" loading="lazy" /><span className="tag">Foto ilustrasi</span></div></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Artikel" title="Panduan dan Tips Seputar Sewa Alat Berat" center />
          <div className="grid g3">
            {ARTICLES.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <article className="pcard">
                  <Link href={`/artikel/${a.slug}`} className="pic" aria-label={a.title}>
                    <Image src={`/assets/artikel/gambar${a.image}.jpg`} alt={`Ilustrasi untuk artikel ${a.title}`} width={800} height={450} sizes="(max-width:620px) 100vw, 33vw" loading="lazy" />
                  </Link>
                  <div className="body" style={{ paddingTop: 20 }}>
                    <h3><Link href={`/artikel/${a.slug}`}>{a.title}</Link></h3>
                    <p>{a.excerpt}</p>
                    <Link href={`/artikel/${a.slug}`} className="btn btn-dark" style={{ marginTop: 8 }}>Baca Selengkapnya</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: 32 }}><Link href="/artikel" className="btn btn-outline btn-lg">Lihat Semua Artikel</Link></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container" style={{ maxWidth: 900 }}>
          <SecHead eyebrow="FAQ" title="Pertanyaan yang Sering Diajukan tentang Sewa Alat Berat" center />
          <Faq items={GENERAL_FAQ.slice(0, 6)} />
          <div className="center" style={{ marginTop: 24 }}><Link href="/faq" className="btn btn-outline btn-lg">Lihat Semua FAQ</Link></div>
        </div>
      </section>

      <section className="section">
        <CtaBand title="Siap Memulai Proyek Anda? Hubungi Kami Sekarang" text="Konsultasikan kebutuhan alat berat Anda dan dapatkan arahan serta penawaran melalui WhatsApp." image="/assets/beranda/gambar10.jpg" message="Halo ARVANTA EQUIPMENT, saya ingin konsultasi dan minta penawaran sewa alat berat." secondary={{ href: "/kontak", label: "Halaman Kontak" }} />
      </section>
    </>
  );
}
