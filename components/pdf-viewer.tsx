
"use client";

export default function PdfViewer({ url }: { url: string }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white p-3">
        <div>
          <p className="text-sm font-semibold text-[#0B2948]">
            Pratinjau Dokumen PDF
          </p>
          <p className="text-xs text-gray-500">
            Gunakan fitur zoom pada browser untuk memperbesar dokumen.
          </p>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#0B2948] px-4 py-2 text-sm font-semibold text-white"
        >
          Buka PDF
        </a>
      </div>

      <div className="w-full bg-gray-100">
        <iframe
          src={`${url}#toolbar=1&navpanes=0&view=FitH`}
          title="Pratinjau dokumen PDF"
          className="block h-[75vh] min-h-[500px] w-full border-0 md:h-[850px]"
          loading="lazy"
        />
      </div>
    </div>
  );
}
