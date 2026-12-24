
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import RegulasiList from "@/components/regulasi-list";

export const dynamic = "force-dynamic";

export default async function RegulasiPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: documents, error } = await supabase
    .from("regulasi")
    .select("id, judul, deskripsi, kategori, tahun, file_name")
    .eq("is_published", true)
    .order("kategori", { ascending: true })
    .order("judul", { ascending: true });

  return (
    <Shell mode="member">
      <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5">
            <h2 className="font-bold text-red-700">
              Gagal Memuat Dokumen Regulasi
            </h2>
            <p className="mt-2 text-sm text-red-600">
              {error.message}
            </p>
            <p className="mt-2 text-xs text-red-500">
              Kode error: {error.code ?? "Tidak tersedia"}
            </p>
          </div>
        ) : (
          <RegulasiList documents={documents ?? []} />
        )}

      </div>
    </Shell>
  );
}
