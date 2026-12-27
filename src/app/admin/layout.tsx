import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { isCmsConfigured } from "@/lib/cms/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!isCmsConfigured()) redirect("/admin/login");
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user || data.user.app_metadata?.role !== "admin") redirect("/admin/login");
  return <>{children}</>;
}
