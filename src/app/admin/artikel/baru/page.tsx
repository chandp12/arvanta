import { requireAdmin } from "@/lib/cms/require-admin";
import Link from "next/link";
import { createArticle } from "../actions";
import { ArticleAiAssistant } from "../ArticleAiAssistant";

export const metadata = { title: "Tulis Artikel | ARVANTA", robots: { index: false, follow: false } };

export default async function NewArticlePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  return <main className="admin-dashboard"><header className="admin-topbar"><Link href="/admin" className="admin-brand">ARVANTA <span>CMS</span></Link><Link href="/admin/artikel" className="admin-logout">Kembali ke artikel</Link></header>
    <div className="admin-content"><p className="admin-kicker">EDITOR ARTIKEL</p><h1>Tulis Artikel Baru</h1><p className="admin-muted">Isi konten dan metadata SEO. Artikel akan disimpan sebagai draf.</p>
      {error ? <p className="admin-error">{error}</p> : null}
      <ArticleAiAssistant />
      <form id="article-form" action={createArticle} className="admin-editor-form">
        <label>Judul artikel<input name="title" required maxLength={180} placeholder="Contoh: Cara Memilih Forklift untuk Gudang" /></label>
        <label>Slug URL<input name="slug" placeholder="Kosongkan untuk dibuat otomatis dari judul" /></label>
        <label>Ringkasan artikel<textarea name="excerpt" required rows={3} maxLength={300} placeholder="Ringkasan singkat yang menjelaskan isi artikel." /></label>
        <label>Isi artikel<textarea name="body" required rows={14} placeholder="Tulis artikel di sini. Pisahkan paragraf dengan satu baris kosong." /></label>
        <div className="admin-form-grid"><label>SEO title<input name="seo_title" maxLength={70} placeholder="Judul untuk Google" /></label><label>Kata kunci<input name="keywords" placeholder="sewa forklift, rental forklift, ..." /></label></div>
        <label>Meta description<textarea name="seo_description" rows={3} maxLength={160} placeholder="Deskripsi singkat untuk hasil pencarian." /></label>
        <div className="admin-form-actions"><Link href="/admin/artikel" className="admin-logout">Batal</Link><button className="btn btn-dark" type="submit">Simpan sebagai Draf</button></div>
      </form>
    </div></main>;
}
