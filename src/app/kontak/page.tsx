import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Hero, JsonLd, SecHead, Steps, Gallery, FeatureGrid } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMeta({
  path: "/kontak",
  title: "Kontak ARVANTA EQUIPMENT: Minta Penawaran Sewa Alat Berat",
  description:
    "Hubungi ARVANTA EQUIPMENT via WhatsApp 081385253051 untuk konsultasi dan minta penawaran sewa forklift, crane, excavator, dump truck, dan lainnya.",
  image: "/assets/kontak/gambar1.jpg",
  keywords: ["kontak rental alat berat", "hubungi ARVANTA EQUIPMENT", "minta penawaran sewa alat berat", "WhatsApp rental alat berat", "081385253051"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Kontak", path: "/kontak" }])} />
      <Hero image="/assets/kontak/gambar1.jpg" alt="Ilustrasi excavator kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Kontak" }]} h1={<>Hubungi <em>ARVANTA EQUIPMENT</em></>} sub="Konsultasi kebutuhan alat berat dan minta penawaran. Cara tercepat adalah melalui WhatsApp." small>
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin konsultasi dan minta penawaran sewa alat berat." label="Chat WhatsApp 081385253051" size="xl" pulse />
      </Hero>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Kirim Permintaan</span>
            <h2>Minta Penawaran Sewa Alat Berat</h2>
            <p className="lead">Isi formulir singkat ini, lalu kirim lewat WhatsApp. Semakin lengkap informasinya, semakin cepat kami cek ketersediaan unit.</p>
            <ContactForm />
          </div>
          <div>
            <FeatureGrid cols={2} items={[
              { icon: "whatsapp", title: "WhatsApp", text: `${SITE.whatsappLocal} (jalur tercepat untuk konsultasi dan penawaran).` },
              { icon: "map", title: "Area Layanan", text: "Seluruh Indonesia; ketersediaan dikonfirmasi per lokasi proyek." },
              ...(SITE.email ? [{ icon: "mail", title: "Email", text: SITE.email }] : []),
              ...(SITE.address ? [{ icon: "pin", title: "Alamat", text: SITE.address }] : []),
              ...(SITE.openingHours ? [{ icon: "clock", title: "Jam Operasional", text: SITE.openingHours }] : []),
            ]} />
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Alur" title="Setelah Anda Menghubungi Kami" center />
          <Steps />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Gallery folder="kontak" from={1} count={5} alts={["Ilustrasi excavator", "Ilustrasi crane", "Ilustrasi dump truck", "Ilustrasi forklift", "Ilustrasi ikon percakapan WhatsApp"]} />
        </div>
      </section>
    </>
  );
}
