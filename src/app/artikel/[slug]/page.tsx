import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/data/articles";
import { PRODUCTS, getProduct } from "@/data/products";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CtaBand, Hero, JsonLd, ProductGrid, SecHead } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { Icon } from "@/components/Icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMeta({ path: `/artikel/${a.slug}`, title: a.metaTitle, description: a.metaDescription, image: `/assets/artikel/gambar${a.image}.jpg`, keywords: a.keywords, type: "article" });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const rel = a.relatedProducts.map((s) => getProduct(s)!).filter(Boolean);
  const img = `/assets/artikel/gambar${a.image}.jpg`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.metaDescription,
    image: [`${SITE.url}${img}`],
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: "id-ID",
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/assets/logo.jpg` } },
    mainEntityOfPage: `${SITE.url}/artikel/${a.slug}`,
  };
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Artikel", path: "/artikel" }, { name: a.title, path: `/artikel/${a.slug}` }])} />
      <Hero image={img} alt={`Ilustrasi untuk artikel ${a.title}`} crumbs={[{ name: "Beranda", href: "/" }, { name: "Artikel", href: "/artikel" }, { name: a.title }]} h1={a.title} sub={a.excerpt} small>
        <WaButton message={`Halo ARVANTA EQUIPMENT, saya membaca artikel "${a.title}" dan ingin bertanya.`} label="Tanya via WhatsApp" size="lg" />
      </Hero>
      <article className="section">
        <div className="container">
          <div className="prose">
            <p className="meta">Ditulis oleh Tim {SITE.name} · {new Date(a.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })} · {a.readMin} menit baca</p>
            <div className="media" style={{ marginBottom: 28 }}>
              <Image src={`/assets/artikel/gambar${a.image === 7 ? 6 : a.image + 1}.jpg`} alt={`Ilustrasi pendukung ${a.title}`} width={1200} height={675} sizes="(max-width:820px) 100vw, 780px" />
              <span className="tag">Foto ilustrasi</span>
            </div>
            {a.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t, i) => <p key={i}>{t}</p>)}
                {s.list ? <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul> : null}
              </section>
            ))}
            <div className="notice" style={{ marginTop: 32 }}>
              Informasi dalam artikel ini bersifat umum. Untuk kebutuhan proyek Anda, konsultasikan detail unit, lokasi, dan keselamatan kerja.
            </div>
            <p style={{ marginTop: 24 }}>
              Lihat layanan terkait:{" "}
              {rel.map((p, i) => (
                <span key={p.slug}><Link href={`/${p.slug}`}>{p.keyword.charAt(0).toUpperCase() + p.keyword.slice(1)}</Link>{i < rel.length - 1 ? ", " : ". "}</span>
              ))}
              Anda juga dapat <Link href="/kontak">menghubungi kami</Link> untuk minta penawaran.
            </p>
          </div>
        </div>
      </article>
      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Layanan Terkait" title="Alat yang Berhubungan dengan Artikel Ini" />
          <ProductGrid items={rel} cols={3} />
          <div className="chips" style={{ marginTop: 28 }}>
            {ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => (
              <Link key={x.slug} className="chip" href={`/artikel/${x.slug}`}><Icon name="book" size={18} /> {x.title}</Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section"><CtaBand title="Butuh Bantuan Memilih Alat?" text="Ceritakan kebutuhan proyek Anda, kami bantu cek unit yang sesuai." image={img} message={`Halo ARVANTA EQUIPMENT, saya ingin konsultasi setelah membaca artikel "${a.title}".`} /></section>
    </>
  );
}
