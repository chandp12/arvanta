import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, Hero, JsonLd, SecHead } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMeta({
  path: "/artikel",
  title: "Artikel dan Panduan Sewa Alat Berat | ARVANTA EQUIPMENT",
  description:
    "Panduan sewa alat berat: cara memilih forklift, tips menyewa crane, beda excavator dan bulldozer, persiapan bore pile, dan memilih rental alat berat.",
  image: "/assets/artikel/gambar1.jpg",
  keywords: ["artikel alat berat", "panduan sewa alat berat", "tips rental alat berat", "blog alat berat", "cara memilih alat berat"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Artikel", path: "/artikel" }])} />
      <Hero image="/assets/artikel/gambar1.jpg" alt="Ilustrasi forklift kuning membawa pallet" crumbs={[{ name: "Beranda", href: "/" }, { name: "Artikel" }]} h1={<>Artikel dan <em>Panduan</em> Sewa Alat Berat</>} sub="Tips praktis, perbandingan alat, dan checklist persiapan agar keputusan sewa alat berat Anda lebih tepat." small />
      <section className="section">
        <div className="container">
          <SecHead eyebrow="Pengetahuan" title="Artikel Terbaru" center />
          <div className="grid g3">
            {ARTICLES.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <article className="pcard">
                  <Link href={`/artikel/${a.slug}`} className="pic" aria-label={a.title}>
                    <Image src={`/assets/artikel/gambar${a.image}.jpg`} alt={`Ilustrasi untuk artikel ${a.title}`} width={800} height={450} sizes="(max-width:620px) 100vw, 33vw" loading={i < 3 ? "eager" : "lazy"} />
                  </Link>
                  <div className="body" style={{ paddingTop: 20 }}>
                    <span className="meta">{new Date(a.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })} · {a.readMin} menit baca</span>
                    <h3><Link href={`/artikel/${a.slug}`}>{a.title}</Link></h3>
                    <p>{a.excerpt}</p>
                    <Link href={`/artikel/${a.slug}`} className="btn btn-dark" style={{ marginTop: 8 }}>Baca Artikel</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section"><CtaBand title="Punya Pertanyaan tentang Alat Berat?" text="Tanyakan langsung kepada kami via WhatsApp, kami bantu arahkan." image="/assets/artikel/gambar7.jpg" message="Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai alat berat." /></section>
    </>
  );
}
