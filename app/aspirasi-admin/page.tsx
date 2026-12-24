
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import {
  MessageSquareText,
  Clock,
  CheckCircle2,
  LoaderCircle,
  Trash2,
  Send,
  User,
} from "lucide-react";

export const dynamic = "force-dynamic";

const ADMIN_UID = "5b025cce-63ea-4da8-b60b-62bbee7f7766";

async function verifyAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.id !== ADMIN_UID) {
    redirect("/login");
  }

  return supabase;
}

async function updateAspirasi(formData: FormData) {
  "use server";

  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  const tanggapan = String(formData.get("tanggapan") || "").trim();

  const allowedStatuses = ["Menunggu", "Diproses", "Selesai"];

  if (!id || !allowedStatuses.includes(status)) {
    throw new Error("Data aspirasi tidak valid.");
  }

  if (tanggapan.length > 5000) {
    throw new Error("Tanggapan maksimal 5000 karakter.");
  }

  await verifyAdmin();

  const supabase = await createClient();

  const { error } = await supabase
    .from("aspirasi")
    .update({
      status,
      tanggapan_admin: tanggapan || null,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Gagal memperbarui aspirasi: ${error.message}`);
  }

  revalidatePath("/aspirasi-admin");
  revalidatePath("/aspirasi");
}

async function deleteAspirasi(formData: FormData) {
  "use server";

  const id = String(formData.get("id") || "");

  if (!id) {
    throw new Error("ID aspirasi tidak valid.");
  }

  await verifyAdmin();

  const supabase = await createClient();

  const { error } = await supabase
    .from("aspirasi")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`Gagal menghapus aspirasi: ${error.message}`);
  }

  revalidatePath("/aspirasi-admin");
  revalidatePath("/aspirasi");
}

export default async function AspirasiAdminPage() {
  const supabase = await verifyAdmin();

  const { data: aspirasi, error } = await supabase
    .from("aspirasi")
    .select(
      "id, user_id, ticket_no, kategori, subjek, pesan, status, tanggapan_admin, created_at"
    )
    .order("created_at", { ascending: false });

  const documents = aspirasi ?? [];

  const menunggu = documents.filter(
    (item) => item.status === "Menunggu"
  ).length;

  const diproses = documents.filter(
    (item) => item.status === "Diproses"
  ).length;

  const selesai = documents.filter(
    (item) => item.status === "Selesai"
  ).length;

  return (
    <Shell mode="admin">
      <div className="mx-auto max-w-7xl space-y-6">

        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-sky-100 p-3 text-[#008FC5]">
              <MessageSquareText size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#0B2948]">
                Aspirasi Anggota
              </h1>
              <p className="text-sm text-gray-500">
                Kelola aspirasi, kritik, dan saran anggota SPKA.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Gagal mengambil data: {error.message}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-xl border bg-white p-4">
            <p className="text-xs text-gray-500">Total Aspirasi</p>
            <p className="mt-2 text-2xl font-bold text-[#0B2948]">
              {documents.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <Clock size={14} /> Menunggu
            </p>
            <p className="mt-2 text-2xl font-bold text-orange-500">
              {menunggu}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <LoaderCircle size={14} /> Diproses
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-600">
              {diproses}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <CheckCircle2 size={14} /> Selesai
            </p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {selesai}
            </p>
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-bold text-[#0B2948]">
            Daftar Aspirasi Masuk
          </h2>

          {documents.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-white p-10 text-center">
              <MessageSquareText
                size={38}
                className="mx-auto mb-3 text-gray-300"
              />
              <p className="font-semibold text-gray-700">
                Belum ada aspirasi masuk
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Aspirasi anggota akan muncul di halaman ini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                >
                  <div className="space-y-3 p-4 md:p-5">

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#008FC5]">
                          {item.kategori}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === "Selesai"
                              ? "bg-green-50 text-green-700"
                              : item.status === "Diproses"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-orange-50 text-orange-700"
                          }`}
                        >
                          {item.status || "Menunggu"}
                        </span>
                      </div>

                      <span className="text-xs text-gray-400">
                        {new Date(item.created_at).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                          timeZone: "Asia/Jakarta",
                        })}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[#0B2948]">
                        {item.subjek}
                      </h3>
                      <p className="mt-1 text-xs text-gray-400">
                        Tiket: {item.ticket_no || item.id.slice(0, 8)}
                      </p>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500">
                        <User size={14} />
                        Pesan Anggota
                      </div>
                      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                        {item.pesan}
                      </p>
                    </div>

                    <details className="group rounded-lg border border-sky-100">
                      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-[#008FC5]">
                        Berikan tanggapan / Ubah status
                      </summary>

                      <form action={updateAspirasi} className="space-y-4 border-t border-sky-100 p-4">
                        <input
                          type="hidden"
                          name="id"
                          value={item.id}
                        />

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Status Aspirasi
                          </label>
                          <select
                            name="status"
                            defaultValue={item.status || "Menunggu"}
                            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#008FC5]"
                          >
                            <option value="Menunggu">Menunggu</option>
                            <option value="Diproses">Diproses</option>
                            <option value="Selesai">Selesai</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Tanggapan Pengurus
                          </label>
                          <textarea
                            name="tanggapan"
                            rows={4}
                            maxLength={5000}
                            defaultValue={item.tanggapan_admin || ""}
                            placeholder="Tuliskan tanggapan untuk anggota..."
                            className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-[#008FC5]"
                          />
                        </div>

                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#008FC5] px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
                        >
                          <Send size={16} />
                          Simpan Tanggapan
                        </button>
                      </form>
                    </details>

                    <form
                      action={deleteAspirasi}
                      onSubmit={undefined}
                      className="flex justify-end border-t border-gray-100 pt-3"
                    >
                      <input
                        type="hidden"
                        name="id"
                        value={item.id}
                      />
                      <button
                        type="submit"
                        formAction={deleteAspirasi}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={15} />
                        Hapus Aspirasi
                      </button>
                    </form>

                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
