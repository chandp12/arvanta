import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { IMG_NOTE, SITE } from "@/lib/site";
import { WaButton } from "./Wa";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="top">
          <div>
            <div className="logo-box">
              <Image src="/assets/logo.jpg" alt="Logo ARVANTA EQUIPMENT" width={1600} height={533} sizes="200px" />
            </div>
            <p>
              {SITE.name} menyediakan jasa sewa dan rental alat berat untuk proyek konstruksi, infrastruktur, industri, pertambangan, dan pergudangan di seluruh Indonesia.
            </p>
            <WaButton message="Halo ARVANTA EQUIPMENT, saya ingin konsultasi sewa alat berat." label="Konsultasi WhatsApp" size="md" />
            {SITE.legalInfo ? <p style={{ marginTop: 14 }}>{SITE.legalInfo}</p> : null}
          </div>
          <div>
            <h4>Sewa Alat Berat</h4>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`}>{p.h1.split(" untuk ")[0]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Perusahaan</h4>
            <ul>
              <li><Link href="/tentang-kami">Tentang Kami</Link></li>
              <li><Link href="/layanan">Layanan</Link></li>
              <li><Link href="/area-layanan">Area Layanan</Link></li>
              <li><Link href="/artikel">Artikel</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/kontak">Kontak</Link></li>
              <li><Link href="/kebijakan-privasi">Kebijakan Privasi</Link></li>
              <li><Link href="/syarat-ketentuan">Syarat dan Ketentuan</Link></li>
            </ul>
          </div>
          <div>
            <h4>Kontak</h4>
            <ul>
              <li>
                WhatsApp:{" "}
                <a href={`https://wa.me/${SITE.whatsappIntl}`} target="_blank" rel="noopener noreferrer">
                  {SITE.whatsappLocal}
                </a>
              </li>
              {SITE.email ? <li>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li> : null}
              {SITE.address ? <li>{SITE.address}</li> : null}
              {SITE.openingHours ? <li>Jam operasional: {SITE.openingHours}</li> : null}
              <li>Area layanan: seluruh Indonesia (ketersediaan dikonfirmasi per lokasi)</li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} {SITE.name}. Seluruh hak cipta dilindungi.</span>
          <span>{IMG_NOTE}</span>
        </div>
      </div>
    </footer>
  );
}
