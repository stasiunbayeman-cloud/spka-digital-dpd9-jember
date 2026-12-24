
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import SubmitButton from "@/components/submit-button";
import {
  CalendarDays,
  CalendarPlus,
  Clock3,
  MapPin,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  CalendarCheck2,
} from "lucide-react";

export const dynamic = "force-dynamic";

const ADMIN_UID = "5b025cce-63ea-4da8-b60b-62bbee7f7766";

const KATEGORI = [
  "Organisasi",
  "Rapat",
  "Kegiatan Sosial",
  "Pendidikan",
  "Pelatihan",
  "Kegiatan Lainnya",
];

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

function getDateTimeLocal(value: string | null) {
  if (!value) return "";

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(value));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value || "";

  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

function parseDateTime(value: FormDataEntryValue | null) {
  const raw = String(value || "").trim();

  if (!raw) return null;

  const date = new Date(raw);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Format tanggal atau waktu tidak valid.");
  }

  return date.toISOString();
}

function validateAgenda(formData: FormData) {
  const judul = String(formData.get("judul") || "").trim();
  const kategori = String(formData.get("kategori") || "");
  const deskripsi = String(formData.get("deskripsi") || "").trim();
  const lokasi = String(formData.get("lokasi") || "").trim();

  const tanggalMulai = parseDateTime(formData.get("tanggal_mulai"));
  const tanggalSelesai = parseDateTime(formData.get("tanggal_selesai"));

  if (judul.length < 3 || judul.length > 200) {
    throw new Error("Judul harus terdiri dari 3–200 karakter.");
  }

  if (!KATEGORI.includes(kategori)) {
    throw new Error("Kategori agenda tidak valid.");
  }

  if (!tanggalMulai) {
    throw new Error("Tanggal dan waktu mulai wajib diisi.");
  }

  if (
    tanggalSelesai &&
    new Date(tanggalSelesai) < new Date(tanggalMulai)
  ) {
    throw new Error("Waktu selesai tidak boleh sebelum waktu mulai.");
  }

  if (deskripsi.length > 5000 || lokasi.length > 300) {
    throw new Error("Deskripsi atau lokasi terlalu panjang.");
  }

  return {
    judul,
    kategori,
    deskripsi: deskripsi || null,
    lokasi: lokasi || null,
    tanggal_mulai: tanggalMulai,
    tanggal_selesai: tanggalSelesai,
    is_published: formData.get("is_published") === "on",
  };
}

async function createAgenda(formData: FormData) {
  "use server";

  const supabase = await verifyAdmin();
  const agenda = validateAgenda(formData);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("agenda").insert({
    ...agenda,
    created_by: user?.id,
  });

  if (error) {
    throw new Error(`Gagal menambahkan agenda: ${error.message}`);
  }

  revalidatePath("/agenda-admin");
  revalidatePath("/agenda");
}

async function updateAgenda(formData: FormData) {
  "use server";

  const supabase = await verifyAdmin();

  const id = String(formData.get("id") || "");

  if (!id) {
    throw new Error("ID agenda tidak valid.");
  }

  const agenda = validateAgenda(formData);

  const { error } = await supabase
    .from("agenda")
    .update({
      ...agenda,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Gagal memperbarui agenda: ${error.message}`);
  }

  revalidatePath("/agenda-admin");
  revalidatePath("/agenda");
}

async function deleteAgenda(formData: FormData) {
  "use server";

  const supabase = await verifyAdmin();

  const id = String(formData.get("id") || "");

  if (!id) {
    throw new Error("ID agenda tidak valid.");
  }

  const { error } = await supabase
    .from("agenda")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`Gagal menghapus agenda: ${error.message}`);
  }

  revalidatePath("/agenda-admin");
  revalidatePath("/agenda");
}

function formatTanggal(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value)) + " WIB";
}

export default async function AgendaAdminPage() {
  const supabase = await verifyAdmin();

  const { data, error } = await supabase
    .from("agenda")
    .select("*")
    .order("tanggal_mulai", { ascending: false });

  const agendas = data || [];

  const total = agendas.length;
  const published = agendas.filter((item) => item.is_published).length;
  const draft = total - published;

  return (
    <Shell mode="admin">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2948] via-[#10466D] to-[#008FC5] p-6 text-white shadow-xl sm:p-8">
          <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-sky-200">
                <CalendarDays size={17} />
                EVENT MANAGEMENT SYSTEM
              </div>

              <h1 className="mt-3 text-2xl font-black sm:text-3xl">
                Kelola Agenda Kegiatan
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                Atur jadwal, informasi, dan publikasi kegiatan
                organisasi SPKA DPD 9 Jember.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
              <CalendarPlus size={34} />
            </div>
          </div>
        </section>

        {/* STATISTIK */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Agenda", value: total, color: "text-[#0B2948]" },
            { label: "Diterbitkan", value: published, color: "text-emerald-600" },
            { label: "Draft", value: draft, color: "text-amber-600" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5"
            >
              <p className="text-[10px] font-semibold text-slate-500 sm:text-xs">
                {item.label}
              </p>
              <p className={`mt-2 text-2xl font-black ${item.color} sm:text-3xl`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* FORM TAMBAH */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-4 sm:p-6">
            <div className="rounded-xl bg-sky-100 p-3 text-[#008FC5]">
              <CalendarPlus size={23} />
            </div>
            <div>
              <h2 className="font-extrabold text-[#0B2948]">
                Tambahkan Agenda Baru
              </h2>
              <p className="text-xs text-slate-500">
                Isi informasi kegiatan organisasi.
              </p>
            </div>
          </div>

          <form action={createAgenda} className="space-y-4 p-4 sm:p-6">

            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600">
                Nama Kegiatan *
              </label>
              <input
                name="judul"
                required
                minLength={3}
                maxLength={200}
                placeholder="Contoh: Rapat Koordinasi Pengurus"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Kategori *
                </label>
                <select
                  name="kategori"
                  required
                  defaultValue="Organisasi"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
                >
                  {KATEGORI.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Lokasi Kegiatan
                </label>
                <input
                  name="lokasi"
                  maxLength={300}
                  placeholder="Masukkan lokasi kegiatan"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Tanggal dan Waktu Mulai *
                </label>
                <input
                  type="datetime-local"
                  name="tanggal_mulai"
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Tanggal dan Waktu Selesai
                </label>
                <input
                  type="datetime-local"
                  name="tanggal_selesai"
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600">
                Deskripsi Kegiatan
              </label>
              <textarea
                name="deskripsi"
                rows={4}
                maxLength={5000}
                placeholder="Tuliskan informasi lengkap kegiatan..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-400"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
              <input
                type="checkbox"
                name="is_published"
                defaultChecked
                className="mt-1 h-4 w-4 accent-[#008FC5]"
              />
              <span>
                <span className="block text-sm font-bold text-[#0B2948]">
                  Terbitkan agenda sekarang
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  Agenda langsung dapat dilihat oleh anggota.
                  Hilangkan centang untuk menyimpannya sebagai draft.
                </span>
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:-translate-y-0.5 hover:bg-[#007EAD] active:scale-[0.98] sm:w-auto"
            >
              <CalendarPlus size={18} />
              Simpan Agenda
            </button>
          </form>
        </section>

        {/* DAFTAR AGENDA */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0B2948]">
                Daftar Agenda
              </h2>
              <p className="text-xs text-slate-500">
                Kelola dan perbarui kegiatan organisasi.
              </p>
            </div>
            <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#008FC5]">
              {total} Agenda
            </span>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Gagal mengambil data agenda: {error.message}
            </div>
          )}

          {agendas.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <CalendarDays size={38} className="mx-auto text-slate-300" />
              <p className="mt-3 font-bold text-slate-600">
                Belum ada agenda kegiatan
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Agenda yang ditambahkan akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {agendas.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-bold text-[#008FC5]">
                      {item.kategori}
                    </span>

                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${
                      item.is_published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {item.is_published ? <Eye size={13} /> : <EyeOff size={13} />}
                      {item.is_published ? "Diterbitkan" : "Draft"}
                    </span>
                  </div>

                  <div className="space-y-4 p-4 sm:p-5">
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B2948]">
                        {item.judul}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Clock3 size={14} className="text-[#008FC5]" />
                          {formatTanggal(item.tanggal_mulai)}
                        </span>

                        {item.lokasi && (
                          <span className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-[#F58634]" />
                            {item.lokasi}
                          </span>
                        )}
                      </div>

                      {item.deskripsi && (
                        <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-500">
                          {item.deskripsi}
                        </p>
                      )}
                    </div>

                    {/* FORM EDIT */}
                    <details className="group rounded-xl border border-slate-200">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl p-3 text-sm font-bold text-[#008FC5] transition hover:bg-sky-50">
                        <span className="flex items-center gap-2">
                          <Pencil size={16} />
                          Edit Agenda
                        </span>
                        <span className="text-xs text-slate-400 group-open:rotate-180 transition">
                          ▼
                        </span>
                      </summary>

                      <form action={updateAgenda} className="space-y-4 border-t border-slate-100 p-4">
                        <input type="hidden" name="id" value={item.id} />

                        <div>
                          <label className="mb-2 block text-xs font-bold text-slate-600">
                            Nama Kegiatan *
                          </label>
                          <input
                            name="judul"
                            required
                            minLength={3}
                            maxLength={200}
                            defaultValue={item.judul}
                            className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-sky-400"
                          />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-2 block text-xs font-bold text-slate-600">
                              Kategori *
                            </label>
                            <select
                              name="kategori"
                              required
                              defaultValue={item.kategori}
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
                            >
                              {KATEGORI.map((category) => (
                                <option key={category} value={category}>
                                  {category}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-bold text-slate-600">
                              Lokasi
                            </label>
                            <input
                              name="lokasi"
                              maxLength={300}
                              defaultValue={item.lokasi || ""}
                              className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-2 block text-xs font-bold text-slate-600">
                              Waktu Mulai *
                            </label>
                            <input
                              type="datetime-local"
                              name="tanggal_mulai"
                              required
                              defaultValue={getDateTimeLocal(item.tanggal_mulai)}
                              className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                            />
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-bold text-slate-600">
                              Waktu Selesai
                            </label>
                            <input
                              type="datetime-local"
                              name="tanggal_selesai"
                              defaultValue={getDateTimeLocal(item.tanggal_selesai)}
                              className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-slate-600">
                            Deskripsi
                          </label>
                          <textarea
                            name="deskripsi"
                            rows={3}
                            maxLength={5000}
                            defaultValue={item.deskripsi || ""}
                            className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
                          />
                        </div>

                        <label className="flex items-center gap-3 rounded-xl bg-sky-50 p-3">
                          <input
                            type="checkbox"
                            name="is_published"
                            defaultChecked={item.is_published}
                            className="h-4 w-4 accent-[#008FC5]"
                          />
                          <span className="text-xs font-bold text-[#0B2948]">
                            Terbitkan dan tampilkan kepada anggota
                          </span>
                        </label>

                        <button
                          type="submit"
                          className="w-full rounded-xl bg-[#008FC5] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#007EAD] sm:w-auto"
                        >
                          Simpan Perubahan
                        </button>
                      </form>
                    </details>

                    {/* HAPUS AGENDA */}
                    <form
                      action={deleteAgenda}
                      className="flex justify-end"
                    >
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
                      >
                        <Trash2 size={15} />
                        Hapus Agenda
                      </button>
                    </form>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </Shell>
  );
}
