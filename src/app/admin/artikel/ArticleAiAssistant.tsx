"use client";

import { useState } from "react";

type Draft = { title: string; excerpt: string; seo_title: string; seo_description: string; keywords: string[]; body: string };

export function ArticleAiAssistant() {
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function generate() {
    setLoading(true); setMessage("");
    try {
      const response = await fetch("/api/admin/ai-draft", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, keywords }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Gagal membuat draf.");
      const draft = result.draft as Draft;
      const form = document.getElementById("article-form") as HTMLFormElement | null;
      if (!form) throw new Error("Form artikel tidak ditemukan.");
      const set = (name: string, value: string) => {
        const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
        if (field) field.value = value;
      };
      set("title", draft.title);
      set("excerpt", draft.excerpt);
      set("seo_title", draft.seo_title);
      set("seo_description", draft.seo_description);
      set("keywords", (draft.keywords ?? []).join(", "));
      set("body", draft.body);
      setTopic("");
      setMessage("Draf AI sudah dimasukkan ke formulir. Periksa dan edit seluruh isi sebelum disimpan.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally { setLoading(false); }
  }

  return <section className="admin-ai-box">
    <div><strong>Bantuan AI untuk draf artikel</strong><p>Masukkan topik. Hasil AI akan mengisi formulir dan tetap perlu ditinjau sebelum diterbitkan.</p></div>
    <label>Topik artikel<input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Contoh: Cara menghitung kebutuhan kapasitas forklift" /></label>
    <label>Kata kunci (opsional)<input value={keywords} onChange={e=>setKeywords(e.target.value)} placeholder="forklift, kapasitas angkat, gudang" /></label>
    <button type="button" className="btn btn-dark" disabled={loading || topic.trim().length<8} onClick={generate}>{loading ? "Menyusun draf..." : "Buat Draf dengan AI"}</button>
    {message ? <p className="admin-ai-message">{message}</p> : null}
  </section>;
}
