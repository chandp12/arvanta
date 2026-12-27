import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Kelola Artikel | ARVANTA", robots: { index: false, follow: false } };

export default async function AdminArticlesPage({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const supabase = await createSupabaseServerClient();
  const { data: articles, error } = await supabase.from("articles")
    .select("id,title,slug,status,updated_at,published_at").order("updated_at", { ascending: false });
  const { created } = await searchParams;

  return <main className="admin-dashboard"><header className="admin-topbar"><Link href="/admin" className="admin-brand">ARVANTA <span>CMS</span></Link><Link href="/admin" className="admin-logout">Dashboard</Link></header>
    <div className="admin-content"><p className="admin-kicker">PENGELOLAAN KONTEN</p><div className="admin-heading-row"><div><h1>Artikel</h1><p className="admin-muted">Kelola artikel dan status penerbitannya.</p></div><Link className="btn btn-dark" href="/admin/artikel/baru">+ Tulis Artikel</Link></div>
    {created ? <p className="admin-success">Draf artikel berhasil disimpan.</p> : null}
    {error ? <p className="admin-error">Gagal mengambil data. Pastikan migrasi database sudah dijalankan.</p> : null}
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Judul</th><th>Slug</th><th>Status</th><th>Terakhir diubah</th></tr></thead><tbody>
      {(articles ?? []).map(a => <tr key={a.id}><td><strong>{a.title}</strong></td><td><code>{a.slug}</code></td><td><span className="admin-status">{a.status}</span></td><td>{new Date(a.updated_at).toLocaleDateString("id-ID")}</td></tr>)}
      {!articles?.length ? <tr><td colSpan={4}>Belum ada artikel di CMS. Artikel lama tetap tampil dari data website yang sudah ada.</td></tr> : null}
    </tbody></table></div>
    <p className="admin-footnote">Artikel baru disimpan sebagai draf. Fitur editor lengkap, AI drafting, dan publikasi ke website akan disambungkan pada tahap berikutnya.</p>
  </div></main>;
}
