import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WaFloat } from "@/components/Wa";
import { JsonLd, orgLd } from "@/components/Blocks";
import { SITE } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121214",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Sewa Alat Berat Seluruh Indonesia | ARVANTA EQUIPMENT",
    template: "%s",
  },
  description:
    "Jasa sewa dan rental alat berat untuk proyek konstruksi, industri, dan pergudangan di seluruh Indonesia. Minta penawaran via WhatsApp.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: "/assets/logo.jpg", apple: "/assets/logo.jpg" },
  verification: SITE.googleSiteVerification ? { google: SITE.googleSiteVerification } : undefined,
  openGraph: { siteName: SITE.name, locale: "id_ID", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#utama" className="skip">Lewati ke konten utama</a>
        <JsonLd data={orgLd} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "id-ID" }} />
        <Header />
        <main id="utama">{children}</main>
        <Footer />
        <WaFloat />
        {SITE.gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');`}</Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
