import Link from "next/link";
import { redirect } from "next/navigation";
import { isCmsConfigured } from "@/lib/cms/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signInAdmin } from "../actions";

export const metadata = { title: "Login Admin | ARVANTA" };

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (isCmsConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    if (data.user?.app_metadata?.role === "admin") redirect("/admin");
  }
  const { error } = await searchParams;

  return (
    <main className="admin-shell">
      <section className="admin-card">
        <Link href="/" className="admin-back">← Kembali ke website</Link>
        <p className="admin-kicker">ARVANTA EQUIPMENT</p>
        <h1>Masuk ke CMS</h1>
        <p className="admin-muted">Kelola artikel dan halaman area layanan dari satu tempat.</p>
        {!isCmsConfigured() ? (
          <div className="admin-notice">
            <strong>CMS belum terhubung ke Supabase.</strong>
            <p>Setelah project Supabase dibuat, tambahkan URL project dan anon key pada environment variables Vercel.</p>
            <p>Panduan konfigurasi tersedia di <code>docs/CMS-SETUP.md</code>.</p>
          </div>
        ) : (
          <form action={signInAdmin} className="admin-form">
            <label htmlFor="email">Email admin</label>
            <input id="email" name="email" type="email" autoComplete="username" required />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
            {error ? <p className="admin-error">{error}</p> : null}
            <button type="submit" className="btn btn-dark">Masuk</button>
          </form>
        )}
      </section>
    </main>
  );
}
