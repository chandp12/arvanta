"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE, waLink } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="t-left">Rental alat berat untuk proyek di seluruh Indonesia</span>
          <a href={`tel:+${SITE.whatsappIntl}`}>Hubungi: {SITE.whatsappLocal}</a>
        </div>
      </div>
      <header className="header">
        <div className="container">
          <Link href="/" className="logo" aria-label="ARVANTA EQUIPMENT - Beranda">
            <Image src="/assets/logo.jpg" alt="Logo ARVANTA EQUIPMENT Heavy Equipment Rental" width={1600} height={533} priority sizes="180px" />
          </Link>
          <nav className="nav" aria-label="Navigasi utama">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <a className="btn btn-wa" href={waLink("Halo ARVANTA EQUIPMENT, saya ingin konsultasi dan minta penawaran sewa alat berat.")} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={24} /> Minta Penawaran
            </a>
            <button className="burger" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
              <Icon name={open ? "close" : "menu"} size={26} />
            </button>
          </div>
        </div>
        <div id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="m-link" onClick={() => setOpen(false)}>
              {n.label} <Icon name="arrow" size={20} />
            </Link>
          ))}
          <a className="btn btn-wa btn-lg btn-block" href={waLink("Halo ARVANTA EQUIPMENT, saya ingin konsultasi dan minta penawaran sewa alat berat.")} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={26} /> Konsultasi via WhatsApp
          </a>
        </div>
      </header>
    </>
  );
}
