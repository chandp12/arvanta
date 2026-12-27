"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
}

export async function createServiceLocation(formData: FormData) {
  const serviceName = String(formData.get("service_name") ?? "").trim();
  const serviceSlug = slugify(String(formData.get("service_slug") ?? ""));
  const city = String(formData.get("city") ?? "").trim();
  const province = String(formData.get("province") ?? "").trim();
  const h1 = String(formData.get("h1") ?? "").trim();
  const intro = String(formData.get("intro") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || `${serviceSlug}-${city}`);
  const seoTitle = String(formData.get("seo_title") ?? "").trim();
  const seoDescription = String(formData.get("seo_description") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  if (!serviceName || !serviceSlug || !city || !h1 || !intro || !details) {
    redirect("/admin/area/baru?error=Lengkapi%20semua%20informasi%20wajib");
  }

  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.app_metadata?.role !== "admin") redirect("/admin/login");

  const { error } = await supabase.from("service_locations").insert({
    service_name: serviceName, service_slug: serviceSlug, city, province, slug, h1, intro,
    content: [{ heading: "Informasi Layanan", paragraphs: details.split(/\\n\\s*\\n/).filter(Boolean) }],
    seo_title: seoTitle || h1, seo_description: seoDescription || intro,
    status: "draft", is_verified_service_area: false,
  });
  if (error) redirect("/admin/area/baru?error=Gagal%20menyimpan.%20Periksa%20slug%20atau%20data");
  revalidatePath("/admin/area");
  redirect("/admin/area?created=1");
}
