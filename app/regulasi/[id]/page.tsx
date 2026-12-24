
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  Download,
  FileText,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { Shell } from "@/components/shell";
import PdfViewer from "@/components/pdf-viewer";

export const dynamic = "force-dynamic";

export default async function RegulasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();

  // Memeriksa autentikasi pengguna
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Mengambil informasi dokumen regulasi
  const { data: document, error } = await supabase
    .from("regulasi")
    .select(
      "id, judul, deskripsi, kategori, tahun, file_path, file_name"
    )
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (error || !document) {
    notFound();
  }

  // Membuat URL sementara untuk membaca PDF
  const {
    data: viewData,
    error: viewError,
  } = await supabase.storage
    .from("regulasi")
    .createSignedUrl(document.file_path, 3600);

  // Membuat URL sementara untuk mengunduh PDF
  const {
    data: downloadData,
    error: downloadError,
  } = await supabase.storage
    .from("regulasi")
    .createSignedUrl(document.file_path, 3600, {
      download: document.file_name,
    });

  return (
    <Shell mode="member">
      <div className="mx-auto w-full max-w-7xl space-y-5 p-4 md:p-6">

        {/* Tombol kembali */}
        <Link
          href="/regulasi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#008FC5] hover:underline"
        >
          <ArrowLeft size={17} />
          Kembali ke Peraturan dan Regulasi
        </Link>

        {/* Informasi dokumen */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div className="flex min-w-0 gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FileText size={25} />
              </div>

              <div className="min-w-0">
                <span className="text-xs font-semibold text-[#008FC5]">
                  {document.kategori}
                  {document.tahun
                    ? ` • ${document.tahun}`
                    : ""}
                </span>

                <h1 className="mt-1 text-lg font-bold text-[#0B2948] md:text-xl">
                  {document.judul}
                </h1>

                {document.deskripsi && (
                  <p className="mt-1 text-sm leading-5 text-gray-500">
                    {document.deskripsi}
                  </p>
                )}
              </div>
            </div>

            {/* Tombol download */}
            {!downloadError && downloadData?.signedUrl && (
              <a
                href={downloadData.signedUrl}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F58634] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <Download size={17} />
                Download PDF
              </a>
            )}
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">

          {viewError || !viewData?.signedUrl ? (
            <div className="p-10 text-center">
              <FileText
                className="mx-auto mb-3 text-gray-400"
                size={40}
              />

              <p className="font-semibold text-gray-700">
                PDF belum dapat ditampilkan
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Silakan kembali beberapa saat lagi atau hubungi pengurus.
              </p>
            </div>
          ) : (
            <PdfViewer url={viewData.signedUrl} />
          )}

        </div>

        {/* Keterangan */}
        <p className="text-center text-xs text-gray-400">
          Dokumen ini disediakan untuk kebutuhan informasi anggota SPKA.
        </p>

      </div>
    </Shell>
  );
}
