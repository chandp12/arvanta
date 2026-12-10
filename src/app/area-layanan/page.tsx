import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { REGIONS } from "@/data/general";
import { buildMeta, breadcrumbLd } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { CtaBand, Faq, FeatureGrid, Gallery, Hero, JsonLd, SecHead } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata = buildMeta({
  path: "/area-layanan",
  title: "Area Layanan Sewa Alat Berat Indonesia | ARVANTA EQUIPMENT",
  description:
    "Terima permintaan sewa alat berat dari seluruh Indonesia. Sebutkan kota dan kawasan proyek Anda; ketersediaan dan mobilisasi dikonfirmasi via WhatsApp.",
  image: "/assets/area-layanan/gambar1.jpg",
  keywords: ["area layanan sewa alat berat", "rental alat berat seluruh Indonesia", "sewa alat berat luar kota", "mobilisasi alat berat", "sewa alat berat nasional"],
});

const FAQ = [
  { q: "Apakah ARVANTA EQUIPMENT melayani proyek di luar Pulau Jawa?", a: "Kami menerima permintaan dari seluruh Indonesia. Ketersediaan unit dan mobilisasi ke lokasi Anda dikonfirmasi per proyek, jadi hubungi kami dengan menyebut kota dan kawasan proyek." },
  { q: "Bagaimana unit dikirim ke lokasi proyek?", a: "Alat berat umumnya dikirim dengan angkutan khusus. Metode dan jadwal pengiriman dikoordinasikan setelah lokasi dan tanggal mulai dikonfirmasi." },
  { q: "Kapan halaman khusus kota tersedia?", a: "Halaman khusus kota ditambahkan bertahap setelah kemampuan melayani area tersebut dikonfirmasi, agar informasi yang Anda baca akurat." },
  { q: "Apa yang perlu saya sebutkan agar ketersediaan cepat dicek?", a: "Jenis alat, kota atau kawasan proyek, tanggal mulai, dan perkiraan durasi sewa." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Beranda", path: "/" }, { name: "Area Layanan", path: "/area-layanan" }])} />
      <Hero image="/assets/area-layanan/gambar1.jpg" alt="Ilustrasi bulldozer kuning di lokasi proyek" crumbs={[{ name: "Beranda", href: "/" }, { name: "Area Layanan" }]} h1={<>Area Layanan <em>Sewa Alat Berat</em> Seluruh Indonesia</>} sub="Kami menerima permintaan rental alat berat dari berbagai kota dan provinsi. Sebutkan lokasi proyek Anda, dan kami konfirmasi ketersediaan serta mobilisasi unit." small>
        <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin cek ketersediaan sewa alat berat untuk lokasi ..." label="Cek Lokasi Proyek Saya" size="lg" pulse />
      </Hero>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Cakupan Nasional</span>
            <h2>Rental Alat Berat untuk Proyek di Berbagai Wilayah</h2>
            <p className="lead">Proyek tidak selalu berada di kota besar. Karena itu kami menerima permintaan dari seluruh Indonesia dan mengonfirmasi ketersediaan unit, jadwal, serta mobilisasi per lokasi.</p>
            <p className="lead">Pilih wilayah Anda di bawah ini untuk langsung memulai percakapan WhatsApp dengan konteks yang sudah terisi.</p>
            <div className="chips">
              {REGIONS.map((r) => (
                <a key={r} className="chip" href={waLink(`Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa alat berat untuk proyek di wilayah ${r}.`)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18} /> {r}</a>
              ))}
            </div>
          </div>
          <Reveal><div className="media"><Image src="/assets/area-layanan/gambar6.jpg" alt="Ilustrasi penanda lokasi pada peta layanan" width={1200} height={750} sizes="(max-width:900px) 100vw, 50vw" /></div></Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SecHead eyebrow="Koordinasi Pengiriman" title="Bagaimana Kami Menangani Proyek di Luar Kota" center />
          <FeatureGrid items={[
            { icon: "pin", title: "Konfirmasi Lokasi", text: "Anda menyebut kota dan kawasan proyek, lalu kami cek kemungkinan layanan di area tersebut." },
            { icon: "clock", title: "Cek Jadwal Unit", text: "Ketersediaan unit disesuaikan dengan tanggal mulai dan durasi pekerjaan Anda." },
            { icon: "truck", title: "Mobilisasi Unit", text: "Pengiriman alat berat dikoordinasikan setelah detail lokasi dan akses dikonfirmasi." },
          ]} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow="Alat yang Tersedia untuk Dikonsultasikan" title="Sewa Alat Berat untuk Area Proyek Anda" center />
          <div className="chips" style={{ justifyContent: "center" }}>
            {PRODUCTS.map((p) => (
              <Link key={p.slug} className="chip" href={`/${p.slug}`}><Icon name={p.icon} size={18} /> Sewa {p.name}</Link>
            ))}
          </div>
          <div style={{ marginTop: 40 }}><Gallery folder="area-layanan" from={2} count={5} alts={["Ilustrasi bulldozer proyek", "Ilustrasi dump truck proyek", "Ilustrasi crane proyek", "Ilustrasi excavator proyek", "Ilustrasi penanda lokasi pada peta"]} /></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container" style={{ maxWidth: 900 }}>
          <SecHead eyebrow="FAQ" title="Pertanyaan tentang Area Layanan" center />
          <Faq items={FAQ} />
        </div>
      </section>
      <section className="section"><CtaBand title="Sebutkan Lokasi Proyek Anda" text="Kami konfirmasi ketersediaan alat berat dan mobilisasi ke area Anda via WhatsApp." image="/assets/area-layanan/gambar4.jpg" message="Halo ARVANTA EQUIPMENT, lokasi proyek saya di ... dan saya butuh sewa alat berat." /></section>
    </>
  );
}
