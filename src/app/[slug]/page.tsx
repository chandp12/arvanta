import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, asset, getProduct } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { WaButton } from "@/components/Wa";
import { Reveal } from "@/components/Reveal";
import { CtaBand, Checks, Faq, FeatureGrid, Gallery, Hero, JsonLd, ProductGrid, SecHead, Steps } from "@/components/Blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const k = p.keyword;
  return buildMeta({
    path: `/${p.slug}`,
    title: p.metaTitle,
    description: p.metaDescription,
    image: asset(p.folder, 1),
    keywords: [k, `rental ${p.name.toLowerCase()}`, `jasa ${k}`, `${k} Indonesia`, `${k} untuk proyek`, `${k} konsultasi penawaran`, "rental alat berat", "sewa alat berat"],
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const msg = `Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai ${p.keyword} untuk lokasi ...`;
  const related = p.related.map((s) => getProduct(s)!).filter(Boolean);
  const arts = ARTICLES.filter((a) => a.relatedProducts.includes(p.slug)).slice(0, 3);
  const url = `${SITE.url}/${p.slug}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.h1,
    serviceType: `Rental ${p.name}`,
    description: p.metaDescription,
    url,
    image: `${SITE.url}${asset(p.folder, 1)}`,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: { "@type": "Country", name: "Indonesia" },
  };

  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Produk / Armada", path: "/produk" }, { name: `Sewa ${p.name}`, path: `/${p.slug}` }])} />

      <Hero
        image={asset(p.folder, 1)}
        alt={p.alts[0]}
        crumbs={[{ name: "Beranda", href: "/" }, { name: "Produk / Armada", href: "/produk" }, { name: `Sewa ${p.name}` }]}
        badge="Rental alat berat seluruh Indonesia"
        h1={p.h1}
        sub={p.heroSub}
      >
        <WaButton message={msg} label="Minta Penawaran via WhatsApp" size="xl" pulse />
        <a href="#detail" className="btn btn-ghost btn-lg">Lihat Detail</a>
      </Hero>

      {/* Ringkasan */}
      <section className="section" id="detail">
        <div className="container split">
          <div>
            <span className="eyebrow">Ringkasan Layanan</span>
            <h2>Rental {p.name} untuk Kebutuhan Proyek Anda</h2>
            {p.overview.map((t, i) => (
              <p key={i} className="lead">{t}</p>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
              <WaButton message={msg} label="Cek Ketersediaan Unit" size="lg" />
              <Link href="/kontak" className="btn btn-outline btn-lg">Konsultasi Kebutuhan Proyek</Link>
            </div>
          </div>
          <Reveal>
            <div className="media">
              <Image src={asset(p.folder, 2)} alt={p.alts[1]} width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" />
              <span className="tag">Foto ilustrasi</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Jenis pekerjaan */}
      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Jenis Pekerjaan" title={`Pekerjaan yang Cocok dengan ${p.name}`} lead={`Berikut contoh kebutuhan lapangan yang umum ditangani dengan ${p.name.toLowerCase()}. Tidak menemukan pekerjaan Anda? Ceritakan saja via WhatsApp.`} />
          <FeatureGrid items={p.jobs.map((j, i) => ({ icon: ["hardhat", "factory", "warehouse", "road", "building", "tools"][i % 6], title: j.title, text: j.text }))} />
        </div>
      </section>

      {/* Galeri */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Galeri" title={`Galeri Ilustrasi Sewa ${p.name}`} lead="Visualisasi alat dari berbagai sudut dan suasana kerja." />
          <Gallery folder={p.folder} alts={p.alts.slice(1)} from={2} count={5} />
        </div>
      </section>

      {/* Opsi unit */}
      <section className="section dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Opsi Unit</span>
            <h2>Jenis dan Opsi {p.name} yang Dapat Dikonsultasikan</h2>
            <p className="lead">Spesifikasi dan ketersediaan unit dikonfirmasi saat Anda menghubungi kami. Hubungi kami untuk ketersediaan sesuai jadwal dan lokasi proyek.</p>
            <ul className="checks" style={{ marginTop: 18 }}>
              {p.types.map((t) => (
                <li key={t.title}>
                  <span className="ck"><Icon name="check" size={16} /></span>
                  <span><strong>{t.title}.</strong> <span style={{ color: "#c0c0c6" }}>{t.text}</span></span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 22 }}>
              <WaButton message={`Halo ARVANTA EQUIPMENT, saya ingin cek ketersediaan unit ${p.keyword.replace("sewa ", "")} untuk lokasi ...`} label="Cek Ketersediaan Unit" />
            </div>
          </div>
          <div className="kv" style={{ color: "#121214" }}>
            <div><b>Layanan</b><span>Rental {p.name}</span></div>
            <div><b>Cakupan</b><span>Seluruh Indonesia</span></div>
            <div><b>Spesifikasi unit</b><span>Dikonfirmasi saat penawaran</span></div>
            <div><b>Skema sewa</b><span>Dikonfirmasi saat penawaran</span></div>
            <div><b>Operator</b><span>Dibahas saat konsultasi</span></div>
            <div><b>Harga</b><span>Sesuai penawaran</span></div>
          </div>
        </div>
      </section>

      {/* Tips memilih + persiapan */}
      <section className="section">
        <div className="container split rev">
          <Reveal>
            <div className="media">
              <Image src={asset(p.folder, 3)} alt={p.alts[2]} width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" loading="lazy" />
              <span className="tag">Foto ilustrasi</span>
            </div>
          </Reveal>
          <div>
            <span className="eyebrow">Panduan Memilih</span>
            <h2>Cara Memilih {p.name} yang Tepat</h2>
            <Checks items={p.tips} />
          </div>
        </div>
      </section>

      {/* Manfaat */}
      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Keunggulan" title={`Mengapa Sewa ${p.name} di ARVANTA EQUIPMENT`} />
          <FeatureGrid items={p.benefits.map((b, i) => ({ icon: ["chat", "clock", "doc"][i % 3], title: b.title, text: b.text }))} />
        </div>
      </section>

      {/* Durasi & persiapan */}
      <section className="section">
        <div className="container grid g2" style={{ alignItems: "start" }}>
          <Reveal>
            <div className="fcard">
              <div className="ic"><Icon name="clock" size={30} /></div>
              <h3>Durasi dan Jenis Sewa</h3>
              <p>
                Tanyakan skema sewa yang tersedia untuk unit yang Anda butuhkan, misalnya harian, mingguan, bulanan, atau berdasarkan proyek. Opsi dan ketentuannya dikonfirmasi saat penawaran.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="fcard">
              <div className="ic"><Icon name="doc" size={30} /></div>
              <h3>Info yang Perlu Disiapkan</h3>
              <Checks items={p.prepare} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Alur */}
      <section className="section dark">
        <div className="container">
          <SecHead eyebrow="Alur Pemesanan" title={`Alur Sewa ${p.name} dari Konsultasi hingga Pengerjaan`} center />
          <Steps />
          <div className="center" style={{ marginTop: 40 }}>
            <WaButton message={msg} label="Mulai Konsultasi via WhatsApp" size="xl" pulse />
          </div>
        </div>
      </section>

      {/* Area layanan */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Area Layanan</span>
            <h2>Sewa {p.name} untuk Proyek di Seluruh Indonesia</h2>
            <p className="lead">
              Kami menerima permintaan {p.keyword} dari berbagai kota dan provinsi di Indonesia. Ketersediaan unit, jadwal, dan mobilisasi ke lokasi Anda dikonfirmasi per proyek. Sebutkan kota dan kawasan proyek Anda saat menghubungi kami.
            </p>
            <div className="chips">
              <Link className="chip" href="/area-layanan"><Icon name="map" size={18} /> Lihat Area Layanan</Link>
              <Link className="chip" href="/kontak"><Icon name="chat" size={18} /> Tanyakan Lokasi Anda</Link>
            </div>
          </div>
          <Reveal>
            <div className="media">
              <Image src={asset(p.folder, 4)} alt={p.alts[3]} width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" loading="lazy" />
              <span className="tag">Foto ilustrasi</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section alt">
        <div className="container" style={{ maxWidth: 900 }}>
          <SecHead eyebrow="FAQ" title={`Pertanyaan Umum tentang ${p.keyword.charAt(0).toUpperCase() + p.keyword.slice(1)}`} center />
          <Faq items={p.faqs} />
        </div>
      </section>

      {/* Terkait */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Alat Terkait" title="Alat Berat Lain yang Sering Dipadukan" lead={`Pekerjaan dengan ${p.name.toLowerCase()} sering membutuhkan alat pendukung berikut.`} />
          <ProductGrid items={related} cols={3} />
          {arts.length ? (
            <div style={{ marginTop: 48 }}>
              <h3>Artikel yang Relevan</h3>
              <div className="chips">
                {arts.map((a) => (
                  <Link key={a.slug} className="chip" href={`/artikel/${a.slug}`}><Icon name="book" size={18} /> {a.title}</Link>
                ))}
              </div>
            </div>
          ) : null}
          <div style={{ marginTop: 28 }} className="chips">
            {PRODUCTS.filter((x) => x.slug !== p.slug).map((x) => (
              <Link key={x.slug} className="chip" href={`/${x.slug}`}><Icon name={x.icon} size={18} /> Sewa {x.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <CtaBand
          title={`Butuh ${p.name}? Konsultasikan Sekarang`}
          text={`Ceritakan jenis pekerjaan, lokasi, dan jadwal Anda. Kami bantu cek ketersediaan ${p.name.toLowerCase()} dan menyusun penawaran.`}
          image={asset(p.folder, 5)}
          message={msg}
          secondary={{ href: "/produk", label: "Lihat Semua Alat" }}
        />
      </section>
    </>
  );
}
