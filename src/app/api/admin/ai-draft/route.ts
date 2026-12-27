import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.app_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Tidak memiliki akses admin." }, { status: 401 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY belum dikonfigurasi di server." }, { status: 503 });

  let payload: { topic?: string; keywords?: string } = {};
  try { payload = await request.json(); } catch { return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 }); }
  const topic = String(payload.topic ?? "").trim().slice(0, 300);
  const keywords = String(payload.keywords ?? "").trim().slice(0, 300);
  if (topic.length < 8) return NextResponse.json({ error: "Topik artikel minimal 8 karakter." }, { status: 400 });

  const prompt = `Buat draf artikel bahasa Indonesia untuk website penyewaan alat berat ARVANTA EQUIPMENT.
Topik: ${topic}
Kata kunci: ${keywords || "tentukan secara relevan"}

Aturan:
- Tulis informatif, natural, spesifik, dan membantu calon penyewa alat berat.
- Jangan mengarang harga, stok, pengalaman proyek, sertifikasi, alamat, cakupan layanan, atau klaim perusahaan.
- Jangan mengklaim ARVANTA memiliki unit/lokasi/layanan tertentu jika tidak diberikan.
- Gunakan panduan umum dan tandai informasi yang perlu diverifikasi oleh editor.
- Hindari keyword stuffing dan pengulangan.
- Hasilkan 5-7 subjudul, paragraf yang substantif, dan daftar bila bermanfaat.
- Meta description maksimal 160 karakter; SEO title maksimal 70 karakter.
Kembalikan JSON valid dengan properti: title, excerpt, seo_title, seo_description, keywords (array string), body (string dengan paragraf dipisahkan dua newline).`;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: prompt,
        text: { format: { type: "json_object" } },
        max_output_tokens: 2200,
      }),
      signal: AbortSignal.timeout(45000),
    });
    const result = await response.json();
    if (!response.ok) return NextResponse.json({ error: "Layanan AI gagal membuat draf. Periksa konfigurasi API." }, { status: 502 });
    const outputText = result.output_text ?? result.output?.flatMap((item: { content?: Array<{ text?: string }> }) => item.content ?? []).map((part: { text?: string }) => part.text ?? "").join("");
    const draft = JSON.parse(outputText);
    if (!draft.title || !draft.excerpt || !draft.body) throw new Error("Invalid AI response");
    return NextResponse.json({ draft });
  } catch {
    return NextResponse.json({ error: "Gagal memproses draf AI. Coba lagi beberapa saat." }, { status: 502 });
  }
}
