import Link from "next/link";
import type { Metadata } from "next";
import { Hero, ProductGrid } from "@/components/Blocks";
import { WaButton } from "@/components/Wa";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "Halaman Tidak Ditemukan | ARVANTA EQUIPMENT", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Hero image="/assets/404/gambar1.jpg" alt="Ilustrasi alat berat di lokasi proyek" h1={<>Halaman <em>Tidak Ditemukan</em></>} sub="Alamat yang Anda tuju tidak tersedia atau sudah dipindahkan. Kembali ke beranda atau lihat katalog alat berat kami." small>
        <Link href="/" className="btn btn-y btn-lg">Kembali ke Beranda</Link>
        <Link href="/produk" className="btn btn-ghost btn-lg">Lihat Semua Alat</Link>
      </Hero>
      <section className="section">
        <div className="container">
          <h2>Mungkin Anda mencari salah satu alat ini</h2>
          <ProductGrid items={PRODUCTS.slice(0, 5)} />
          <div style={{ marginTop: 36 }}>
            <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa alat berat." label="Tanya via WhatsApp" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
