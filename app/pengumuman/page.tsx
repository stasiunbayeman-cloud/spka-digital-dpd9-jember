
"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";
import {
  Megaphone,
  CalendarDays,
  Download,
  Maximize2,
  X,
  FileImage,
  ShieldCheck,
} from "lucide-react";

const announcements = [
  {
    image: "/pesan-presiden-kspbp-nataru-2026-2027.jpg",
    filename: "pesan-presiden-kspbp-nataru-2026-2027.jpg",
    title: "Doa dan Pesan Presiden Konfederasi SP BUMN Perkeretaapian",
    subtitle: "Pesan dan Arahan Presiden untuk Seluruh Pekerja KAI Group",
    category: "PENGUMUMAN RESMI SPKA",
    description:
      "Doa, pesan, dan arahan Presiden Konfederasi SP BUMN Perkeretaapian, Presiden Federasi SP Perkeretaapian, sekaligus Ketua Umum DPP SPKA, H. Edi Suryanto, untuk seluruh pekerja KAI Group dalam pelaksanaan Angkutan Natal 2026 dan Tahun Baru 2027.",
  },
  {
    image: "/pengumuman-perdir-insentif-2027.JPG",
    filename: "pengumuman-perdir-insentif-2027.JPG",
    title: "Terima Kasih KAI",
    subtitle: "Apresiasi atas Release Rencana Perdir Insentif Tahun 2027",
    category: "PENGUMUMAN RESMI SPKA",
    description:
      "Penyampaian apresiasi dan terima kasih kepada PT Kereta Api Indonesia (Persero) atas rencana Perdir Insentif Tahun 2027, sebagai bagian dari komitmen kemitraan industrial dan kesejahteraan pekerja.",
  },
];

export default function PengumumanPage() {
  const [selectedPoster, setSelectedPoster] = useState<number | null>(null);

  function downloadPoster(index: number) {
    const poster = announcements[index];
    const link = document.createElement("a");

    link.href = poster.image;
    link.download = poster.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <Shell mode="member">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* HEADER */}
        <section
          className="relative isolate overflow-hidden rounded-3xl p-6 text-white shadow-xl sm:p-8"
          style={{
            background:
              "linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)",
          }}
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-sky-300/10 blur-3xl" />

          <div className="relative flex items-center gap-4">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
              <Megaphone size={30} />
            </div>

            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-sky-200 sm:text-xs">
                SPKA DIGITAL • DPD 9 JEMBER
              </div>
              <h1 className="mt-2 text-2xl font-black sm:text-3xl">
                Pengumuman Organisasi
              </h1>
              <p className="mt-2 text-xs leading-6 text-blue-100 sm:text-sm">
                Pusat informasi dan pemberitahuan resmi untuk seluruh anggota SPKA.
              </p>
            </div>
          </div>

          <div className="relative mt-6 border-t border-white/20 pt-4">
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 shadow-sm backdrop-blur-sm">
              <ShieldCheck size={18} className="shrink-0 text-[#FFD08A]" />
              <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
                Informasi resmi khusus anggota SPKA
              </span>
            </div>
          </div>
        </section>

        {/* JUDUL DAFTAR */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#008FC5]">
              INFORMASI TERBARU
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              Pengumuman Tersedia
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Informasi dan publikasi resmi organisasi.
            </p>
          </div>

          <div className="rounded-full border border-sky-100 bg-sky-50 px-3 py-2 text-xs font-bold text-[#008FC5]">
            {announcements.length} Pengumuman
          </div>
        </div>

        {/* DAFTAR KARTU PENGUMUMAN */}
        <div className="grid grid-cols-1 gap-6">
          {announcements.map((poster, index) => (
            <article
              key={poster.image}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(11,41,72,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-orange-50 p-3 text-[#F58634]">
                    <Megaphone size={21} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black tracking-wider text-[#F58634]">
                      {poster.category}
                    </div>
                    <h3 className="mt-1 text-sm font-extrabold text-[#0B2948] sm:text-base">
                      {poster.title}
                    </h3>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                  Informasi Resmi
                </span>
              </div>

              {/* GAMBAR POSTER */}
              <div className="bg-slate-50 p-3 sm:p-6">
                <button
                  type="button"
                  onClick={() => setSelectedPoster(index)}
                  className="group relative mx-auto flex w-full max-w-2xl items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm"
                  aria-label={`Perbesar poster ${poster.title}`}
                >
                  <img
                    src={poster.image}
                    alt={poster.title}
                    className="block max-h-[750px] w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                  />

                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#0B2948]/90 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition group-hover:bg-[#008FC5]">
                    <Maximize2 size={15} />
                    Perbesar Poster
                  </span>
                </button>
              </div>

              {/* DESKRIPSI DAN AKSI */}
              <div className="space-y-4 p-4 sm:p-6">
                <div>
                  <h4 className="text-base font-extrabold leading-6 text-[#0B2948] sm:text-lg">
                    {poster.subtitle}
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {poster.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <CalendarDays size={15} />
                    Publikasi Organisasi SPKA
                  </div>

                  <button
                    type="button"
                    onClick={() => downloadPoster(index)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:-translate-y-0.5 hover:bg-[#007EAD] active:scale-95 sm:w-auto"
                  >
                    <Download size={17} />
                    Download Poster
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0B2948]">
            <FileImage size={16} className="text-[#008FC5]" />
            SPKA DIGITAL • DPD 9 JEMBER
          </div>
          <p className="mt-1 text-[10px] text-slate-500">
            Bersatu, Solid, dan Berdaulat.
          </p>
        </div>
      </div>

      {/* MODAL PERBESAR */}
      {selectedPoster !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          onClick={() => setSelectedPoster(null)}
        >
          <div
            className="relative flex h-full w-full max-w-5xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPoster(null)}
              aria-label="Tutup poster"
              className="absolute right-0 top-0 z-10 rounded-full bg-white/15 p-3 text-white transition hover:bg-red-500"
            >
              <X size={22} />
            </button>

            <img
              src={announcements[selectedPoster].image}
              alt={announcements[selectedPoster].title}
              className="max-h-[82vh] max-w-full rounded-lg object-contain"
            />

            <button
              type="button"
              onClick={() => downloadPoster(selectedPoster)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F58634] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
            >
              <Download size={18} />
              Download Poster
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}
