
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FileText,
  Download,
  BookOpen,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

type Regulasi = {
  id: string;
  judul: string;
  deskripsi: string | null;
  kategori: string;
  tahun: number | null;
  file_name: string;
};

export default function RegulasiList({
  documents,
}: {
  documents: Regulasi[];
}) {
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState("Semua");

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(documents.map((d) => d.kategori)))],
    [documents]
  );

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        doc.judul.toLowerCase().includes(keyword) ||
        doc.kategori.toLowerCase().includes(keyword) ||
        (doc.deskripsi ?? "").toLowerCase().includes(keyword);

      const matchesCategory =
        kategori === "Semua" || doc.kategori === kategori;

      return matchesSearch && matchesCategory;
    });
  }, [documents, search, kategori]);

  return (
    <div className="space-y-6">
    <div
  className="relative isolate overflow-hidden rounded-3xl p-6 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] md:p-8"
  style={{
    background:
      "linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)",
  }}
>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/10 p-3">
            <BookOpen size={26} />
          </div>
          <div>
            <p className="text-sm text-blue-100">Pusat Dokumen Anggota</p>
            <h1 className="text-2xl font-bold md:text-3xl">
              Peraturan & Regulasi
            </h1>
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100">
          Akses dokumen peraturan, perjanjian kerja bersama, surat edaran,
          dan materi panduan SPKA dalam satu tempat.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="rounded-xl bg-white/10 px-4 py-3">
            <p className="text-2xl font-bold">{documents.length}</p>
            <p className="text-xs text-blue-100">Total Dokumen</p>
          </div>
          <div className="rounded-xl bg-white/10 px-4 py-3">
            <p className="text-2xl font-bold">{categories.length - 1}</p>
            <p className="text-xs text-blue-100">Kategori</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul atau isi deskripsi dokumen..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-[#008FC5]/10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setKategori(item)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                kategori === item
                  ? "bg-[#0B2948] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#008FC5] hover:text-[#008FC5]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B2948]">
            Daftar Dokumen
          </h2>
          <p className="text-sm text-gray-500">
            {filteredDocuments.length} dokumen ditemukan
          </p>
        </div>
      </div>

      {filteredDocuments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <FileText className="mx-auto mb-3 text-gray-400" size={36} />
          <p className="font-semibold text-gray-700">
            Dokumen tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Coba gunakan kata kunci atau kategori lain.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredDocuments.map((doc) => (
            <article
              key={doc.id}
              className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-[#008FC5]/50 hover:shadow-md"
            >
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <FileText size={25} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-[#008FC5]">
                    {doc.kategori}
                  </span>
                  <h3 className="mt-2 font-bold leading-5 text-[#0B2948]">
                    {doc.judul}
                  </h3>
                  {doc.deskripsi && (
                    <p className="mt-2 line-clamp-2 text-sm leading-5 text-gray-500">
                      {doc.deskripsi}
                    </p>
                  )}
                  {doc.tahun && (
                    <p className="mt-3 flex items-center gap-1 text-xs text-gray-400">
                      <CalendarDays size={14} />
                      Tahun {doc.tahun}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-400">Dokumen PDF</span>
                <Link
                  href={`/regulasi/${doc.id}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#008FC5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0077a5]"
                >
                  <BookOpen size={15} />
                  Baca PDF
                  <ChevronRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
