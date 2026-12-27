import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Landing Page Area | ARVANTA", robots: { index: false, follow: false } };

export default async function AdminAreaPage({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const supabase = await createSupabaseServerClient();
  const { data: pages, error } = await supabase.from("service_locations")
    .select("id,service_name,city,province,slug,status,is_verified_service_area,updated_at")
    .order("updated_at", { ascending: false });
  const { created } = await searchParams;
  return <main className="admin-dashboard"><header className="admin-topbar"><Link href="/admin" className="admin-brand">ARVANTA <span>CMS</span></Link><Link href="/admin" className="admin-logout">Dashboard</Link></header>
    <div className="admin-content"><p className="admin-kicker">PENGELOLAAN AREA LAYANAN</p><div className="admin-heading-row"><div><h1>Landing Page Area</h1><p className="admin-muted">Kelola halaman layanan berdasarkan kota dan wilayah.</p></div><Link className="btn btn-dark" href="/admin/area/baru">+ Buat Landing Page</Link></div>
    {created ? <p className="admin-success">Draf landing page berhasil disimpan.</p> : null}
    {error ? <p className="admin-error">Gagal mengambil data. Pastikan migrasi database sudah dijalankan.</p> : null}
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Layanan</th><th>Kota</th><th>Slug</th><th>Status</th><th>Area terverifikasi</th></tr></thead><tbody>
      {(pages ?? []).map(p=><tr key={p.id}><td><strong>{p.service_name}</strong></td><td>{p.city}{p.province ? `, ${p.province}` : ""}</td><td><code>{p.slug}</code></td><td><span className="admin-status">{p.status}</span></td><td>{p.is_verified_service_area ? "Ya" : "Belum"}</td></tr>)}
      {!pages?.length ? <tr><td colSpan={5}>Belum ada landing page. Halaman baru akan tersimpan sebagai draf.</td></tr> : null}
    </tbody></table></div>
    <p className="admin-footnote">Landing page tidak otomatis diindeks. Area harus diverifikasi dan konten perlu memiliki informasi lokal yang nyata sebelum diterbitkan.</p>
  </div></main>;
}
