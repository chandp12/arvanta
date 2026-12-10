import Link from "next/link";
import { GENERAL_FAQ } from "@/data/general";
import { PRODUCTS } from "@/data/products";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { CtaBand, Faq, Hero, JsonLd, SecHead } from "@/components/Blocks";
import { Icon } from "@/components/Icon";

export const metadata = buildMeta({
  path: "/faq",
  title: "FAQ Sewa Alat Berat: Pertanyaan Umum | ARVANTA EQUIPMENT",
  description:
    "Jawaban pertanyaan umum sewa alat berat ARVANTA EQUIPMENT: cara minta penawaran, area layanan, operator, harga, dan informasi yang perlu disiapkan.",
  image: "/assets/faq/gambar1.jpg",
  keywords: ["FAQ sewa alat berat", "pertanyaan rental alat berat", "cara sewa alat berat", "harga sewa alat berat"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <Hero image="/assets/faq/gambar1.jpg" alt="Ilustrasi bulldozer kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "FAQ" }]} h1={<>Pertanyaan Umum <em>Sewa Alat Berat</em></>} sub="Temukan jawaban cepat seputar cara sewa, area layanan, operator, dan penawaran." small />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <SecHead eyebrow="FAQ" title="Yang Sering Ditanyakan" center />
          <Faq items={GENERAL_FAQ} />
          <h3 style={{ marginTop: 40 }}>FAQ per alat</h3>
          <div className="chips">
            {PRODUCTS.map((p) => <Link key={p.slug} className="chip" href={`/${p.slug}`}><Icon name={p.icon} size={18} /> FAQ Sewa {p.name}</Link>)}
          </div>
        </div>
      </section>
      <section className="section"><CtaBand title="Pertanyaan Anda Belum Terjawab?" text="Tanyakan langsung via WhatsApp, kami bantu jawab." image="/assets/faq/gambar3.jpg" message="Halo ARVANTA EQUIPMENT, saya punya pertanyaan mengenai sewa alat berat." /></section>
    </>
  );
}
