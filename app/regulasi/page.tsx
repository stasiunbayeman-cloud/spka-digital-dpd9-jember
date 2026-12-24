
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import RegulasiList from "@/components/regulasi-list";

export const dynamic = "force-dynamic";

export default async function RegulasiPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: documents, error } = await supabase
    .from("regulasi")
    .select("id, judul, deskripsi, kategori, tahun, file_name")
    .eq("is_published", true)
    .order("kategori", { ascending: true })
    .order("judul", { ascending: true });

  if (error) {
    console.error("Gagal mengambil regulasi:", error.message);
  }

  return (
    <Shell mode="member">
      <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
        <RegulasiList documents={documents ?? []} />
      </div>
    </Shell>
  );
}
