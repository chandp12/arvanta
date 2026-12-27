import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signOutAdmin } from "./actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard CMS | ARVANTA", robots: { index: false, follow: false } };

export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.app_metadata?.role !== "admin") redirect("/admin/login");
  const [{ count: articleCount }, { count: locationCount }, { count: draftArticles }] = await Promise.all([
    supabase.from("articles").select("*", { count: "exact", head: true }),
    supabase.from("service_locations").select("*", { count: "exact", head: true }),
    supabase.from("articles").select("*", { count: "exact", head: true }).eq("status", "draft"),
  ]);

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <Link href="/" className="admin-brand">ARVANTA <span>CMS</span></Link>
        <form action={signOutAdmin}><button className="admin-logout" type="submit">Keluar</button></form>
      </header>
      <div className="admin-content">
        <p className="admin-kicker">CONTENT MANAGEMENT</p>
        <h1>Dashboard</h1>
        <p className="admin-muted">Kelola konten website ARVANTA EQUIPMENT.</p>
        <div className="admin-stats">
          <article><span>Total artikel</span><strong>{articleCount ?? 0}</strong></article>
          <article><span>Halaman area layanan</span><strong>{locationCount ?? 0}</strong></article>
          <article><span>Draf artikel</span><strong>{draftArticles ?? 0}</strong></article>
        </div>
        <div className="admin-panels">
          <section className="admin-panel"><div><h2>Artikel</h2><p>Tulis, revisi, simpan sebagai draf, dan kelola artikel.</p></div><Link className="admin-logout" href="/admin/artikel">Kelola artikel →</Link></section>
          <section className="admin-panel"><div><h2>Landing page area</h2><p>Kelola halaman layanan berdasarkan kota dan wilayah yang benar-benar terlayani.</p></div><Link className="admin-logout" href="/admin/area">Kelola area →</Link></section>
          <section className="admin-panel"><div><h2>Media</h2><p>Kelola gambar pendukung artikel dan halaman layanan.</p></div><span className="admin-soon">Tahap berikutnya</span></section>
        </div>
        <p className="admin-footnote">Konten belum otomatis diterbitkan. Setiap halaman perlu ditinjau dan diverifikasi sebelum dipublikasikan.</p>
      </div>
    </main>
  );
}
