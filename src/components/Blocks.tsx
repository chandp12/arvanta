import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { WaButton } from "./Wa";
import { Reveal } from "./Reveal";
import { PRODUCTS, asset, type Product } from "@/data/products";
import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      {items.map((it, i) => (
        <span key={i}>
          {it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          {i < items.length - 1 ? <span aria-hidden="true"> / </span> : null}
        </span>
      ))}
    </nav>
  );
}

export function Hero({
  image,
  alt,
  h1,
  sub,
  crumbs,
  badge,
  children,
  small,
}: {
  image: string;
  alt: string;
  h1: ReactNode;
  sub: string;
  crumbs?: { name: string; href?: string }[];
  badge?: string;
  children?: ReactNode;
  small?: boolean;
}) {
  return (
    <section className={`hero ${small ? "sm" : ""}`}>
      <div className="bg">
        <Image src={image} alt={alt} fill priority sizes="100vw" />
      </div>
      <div className="container">
        <div className="inner">
          {crumbs ? <Crumbs items={crumbs} /> : <span />}
          {badge ? <span className="badge"><Icon name="shield" size={18} /> {badge}</span> : <span />}
          <h1>{h1}</h1>
          <p className="sub">{sub}</p>
          <div className="actions">{children}</div>
        </div>
      </div>
      <div className="stripe" aria-hidden="true" />
    </section>
  );
}

export function SecHead({ eyebrow, title, lead, center }: { eyebrow?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`sec-head ${center ? "center" : ""}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <Reveal delay={(i % 4) * 70}>
      <article className="pcard">
        <Link href={`/${p.slug}`} className="pic" aria-label={`Lihat halaman ${p.metaTitle.split(" | ")[0]}`}>
          <Image src={asset(p.folder, 2)} alt={p.alts[1]} width={800} height={450} sizes="(max-width:620px) 100vw, (max-width:1100px) 50vw, 25vw" loading="lazy" />
          <span className="ico"><Icon name={p.icon} size={28} /></span>
        </Link>
        <div className="body">
          <h3><Link href={`/${p.slug}`}>Sewa {p.name}</Link></h3>
          <p>{p.short}</p>
          <div className="row">
            <Link href={`/${p.slug}`} className="btn btn-dark">Lihat Detail</Link>
            <WaButton message={`Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa ${p.name.toLowerCase()} untuk lokasi ...`} label="Tanya" size="md" />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProductGrid({ items, cols = 5 }: { items: Product[]; cols?: 3 | 4 | 5 }) {
  return (
    <div className={`grid g${cols}`}>
      {items.map((p, i) => (
        <ProductCard key={p.slug} p={p} i={i} />
      ))}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={i}>
          <summary>{f.q}</summary>
          <div className="ans">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

export function FeatureGrid({ items, cols = 3, dark }: { items: { icon: string; title: string; text: string }[]; cols?: 2 | 3 | 4; dark?: boolean }) {
  return (
    <div className={`grid g${cols}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 3) * 80}>
          <div className="fcard">
            <div className="ic"><Icon name={it.icon} size={30} /></div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export const STEPS = [
  { title: "Konsultasi kebutuhan", text: "Ceritakan jenis pekerjaan, alat yang dibutuhkan, dan perkiraan durasi via WhatsApp." },
  { title: "Konfirmasi lokasi & jadwal", text: "Kami cek ketersediaan unit sesuai lokasi proyek dan tanggal mulai Anda." },
  { title: "Penawaran", text: "Anda menerima penawaran yang menjelaskan unit, skema sewa, dan syarat." },
  { title: "Kesepakatan", text: "Detail disepakati bersama sebelum pekerjaan atau pengiriman dimulai." },
  { title: "Pengiriman / pekerjaan", text: "Unit dikirim atau pekerjaan dimulai sesuai jadwal yang telah dikonfirmasi." },
];

export function Steps({ dark }: { dark?: boolean }) {
  return (
    <div className="steps">
      {STEPS.map((s, i) => (
        <Reveal key={s.title} delay={i * 80}>
          <div className="step">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand({ title, text, image, message, secondary }: { title: string; text: string; image: string; message: string; secondary?: { href: string; label: string } }) {
  return (
    <div className="container">
      <div className="cta-band">
        <div className="bgimg" aria-hidden="true">
          <Image src={image} alt="" width={1600} height={900} sizes="100vw" loading="lazy" />
        </div>
        <span className="eyebrow">Minta Penawaran</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions">
          <WaButton message={message} label="Chat WhatsApp 081385253051" size="xl" pulse />
          {secondary ? <Link href={secondary.href} className="btn btn-ghost btn-lg">{secondary.label}</Link> : null}
        </div>
      </div>
    </div>
  );
}

export function Gallery({ folder, alts, from = 1, count = 6, note = true }: { folder: string; alts: string[]; from?: number; count?: number; note?: boolean }) {
  const idx = Array.from({ length: count }, (_, i) => from + i);
  return (
    <>
      <div className="gallery">
        {idx.map((n, i) => (
          <Reveal key={n} delay={i * 60} className="gi">
            <figure style={{ margin: 0, height: "100%" }}>
              <Image src={asset(folder, n)} alt={alts[i] ?? alts[0]} width={1000} height={560} sizes="(max-width:860px) 50vw, 25vw" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </figure>
          </Reveal>
        ))}
      </div>
      {note ? <p className="note">Foto pada galeri adalah ilustrasi, bukan armada aktual. Unit dan spesifikasi sebenarnya dikonfirmasi saat penawaran.</p> : null}
    </>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((t) => (
        <li key={t}>
          <span className="ck"><Icon name="check" size={16} /></span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const words = PRODUCTS.map((p) => `Sewa ${p.name}`);
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {row.concat(row).map((w, i) => (
          <span key={i}>{w} ◆</span>
        ))}
      </div>
    </div>
  );
}

export const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/logo.jpg`,
  slogan: SITE.tagline,
  contactPoint: [{ "@type": "ContactPoint", telephone: `+${SITE.whatsappIntl}`, contactType: "customer service", areaServed: "ID", availableLanguage: ["id"] }],
};
