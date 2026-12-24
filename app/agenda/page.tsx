
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import AgendaCalendar from "@/components/agenda-calendar";

export const dynamic = "force-dynamic";

export default async function AgendaPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data, error } = await supabase
    .from("agenda")
    .select(
      "id, judul, deskripsi, kategori, tanggal_mulai, tanggal_selesai, lokasi"
    )
    .eq("is_published", true)
    .order("tanggal_mulai", { ascending: true });

  return (
    <Shell mode="member">
      <div className="mx-auto max-w-6xl">
        {error ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
            Data agenda belum dapat dimuat. Pastikan tabel agenda
            sudah dibuat dan kebijakan akses Supabase sudah aktif.
          </div>
        ) : (
          <AgendaCalendar agendas={data || []} />
        )}
      </div>
    </Shell>
  );
}
