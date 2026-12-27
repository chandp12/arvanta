"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

export async function createArticle(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const seoTitle = String(formData.get("seo_title") ?? "").trim();
  const seoDescription = String(formData.get("seo_description") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const keywords = String(formData.get("keywords") ?? "").split(",").map(x => x.trim()).filter(Boolean);

  if (!title || !excerpt || !body) redirect("/admin/artikel/baru?error=Judul%2C%20ringkasan%2C%20dan%20isi%20wajib%20diisi");
  const slug = slugify(slugInput || title);
  if (!slug) redirect("/admin/artikel/baru?error=Slug%20tidak%20valid");

  const paragraphs = body.split(/\\n\\s*\\n/).map(x => x.trim()).filter(Boolean);
  const content = [{ heading: "Isi Artikel", paragraphs }];
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.app_metadata?.role !== "admin") redirect("/admin/login");

  const { error } = await supabase.from("articles").insert({
    slug, title, excerpt, content, seo_title: seoTitle || title,
    seo_description: seoDescription || excerpt, keywords, status: "draft",
  });
  if (error) redirect("/admin/artikel/baru?error=Gagal%20menyimpan.%20Periksa%20apakah%20slug%20sudah%20dipakai");
  revalidatePath("/admin/artikel");
  redirect("/admin/artikel?created=1");
}
