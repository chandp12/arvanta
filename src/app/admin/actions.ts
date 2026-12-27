"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signInAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/admin/login?error=Lengkapi%20email%20dan%20password");

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=Email%20atau%20password%20tidak%20valid");

  const { data } = await supabase.auth.getUser();
  if (data.user?.app_metadata?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login?error=Akun%20ini%20belum%20memiliki%20akses%20admin");
  }
  redirect("/admin");
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
