import { requireAdmin } from "@/lib/cms/require-admin";
import Link from "next/link";
import { createServiceLocation } from "../actions";

export const metadata = { title: "Buat Landing Page Area | ARVANTA", robots: { index: false, follow: false } };

export default async function NewAreaPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  return <main className="admin-dashboard"><header className="admin-topbar"><Link href="/admin" className="admin-brand">ARVANTA <span>CMS</span></Link><Link href="/admin/area" className="admin-logout">Kembali ke area</Link></header>
    <div className="admin-content"><p className="admin-kicker">EDITOR LANDING PAGE</p><h1>Buat Halaman Layanan Kota</h1><p className="admin-muted">Halaman baru akan disimpan sebagai draf dan belum muncul di Google.</p>
      {error ? <p className="admin-error">{error}</p> : null}
      <form action={createServiceLocation} className="admin-editor-form">
        <div className="admin-form-grid"><label>Nama layanan<input name="service_name" required placeholder="Forklift" /></label><label>Slug layanan<input name="service_slug" required placeholder="sewa-forklift" /></label></div>
        <div className="admin-form-grid"><label>Kota<input name="city" required placeholder="Medan" /></label><label>Provinsi<input name="province" placeholder="Sumatera Utara" /></label></div>
        <label>H1 halaman<input name="h1" required placeholder="Sewa Forklift di Medan untuk Kebutuhan Proyek" /></label>
        <label>Slug URL<input name="slug" placeholder="Otomatis: sewa-forklift-medan" /></label>
        <label>Pengantar lokal<textarea name="intro" required rows={3} placeholder="Jelaskan layanan dan informasi yang benar-benar berlaku di area ini." /></label>
        <label>Detail layanan<textarea name="details" required rows={10} placeholder="Tuliskan area cakupan, ketersediaan, jenis kebutuhan, logistik/mobilisasi, dan detail lokal yang sudah diverifikasi." /></label>
        <div className="admin-form-grid"><label>SEO title<input name="seo_title" maxLength={70} /></label><label>Meta description<textarea name="seo_description" rows={2} maxLength={160} /></label></div>
        <div className="admin-notice"><strong>Catatan SEO dan validasi.</strong><p>Jangan membuat halaman kota yang hanya mengganti nama lokasi. Pastikan layanan memang tersedia dan informasi lokal sudah benar. Status verifikasi area harus diaktifkan melalui proses admin sebelum halaman dapat diterbitkan.</p></div>
        <div className="admin-form-actions"><Link href="/admin/area" className="admin-logout">Batal</Link><button className="btn btn-dark" type="submit">Simpan sebagai Draf</button></div>
      </form>
    </div></main>;
}
