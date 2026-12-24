
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
  FileWarning,
} from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PdfViewer({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [containerWidth, setContainerWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setContainerWidth(width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const onDocumentLoadSuccess = useCallback(
    ({ numPages }: { numPages: number }) => {
      setNumPages(numPages);
      setPageNumber(1);
      setError(false);
    },
    []
  );

  const previousPage = () => {
    setPageNumber((current) => Math.max(1, current - 1));
  };

  const nextPage = () => {
    setPageNumber((current) => Math.min(numPages, current + 1));
  };

  const zoomIn = () => {
    setZoom((current) => Math.min(2, current + 0.2));
  };

  const zoomOut = () => {
    setZoom((current) => Math.max(0.6, current - 0.2));
  };

  const pageWidth = Math.max(200, containerWidth - 24);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={previousPage}
            disabled={pageNumber <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#0B2948] hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft size={19} />
          </button>

          <span className="min-w-[90px] text-center text-sm font-semibold text-[#0B2948]">
            {pageNumber} / {numPages || "..."}
          </span>

          <button
            onClick={nextPage}
            disabled={!numPages || pageNumber >= numPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#0B2948] hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Halaman berikutnya"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={zoomOut}
            disabled={zoom <= 0.6}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#0B2948] hover:bg-gray-100 disabled:opacity-30"
            aria-label="Perkecil PDF"
          >
            <ZoomOut size={17} />
          </button>

          <span className="min-w-[45px] text-center text-xs font-medium text-gray-600">
            {Math.round(zoom * 100)}%
          </span>

          <button
            onClick={zoomIn}
            disabled={zoom >= 2}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#0B2948] hover:bg-gray-100 disabled:opacity-30"
            aria-label="Perbesar PDF"
          >
            <ZoomIn size={17} />
          </button>
        </div>
      </div>

      {/* PDF Content */}
      <div
        ref={containerRef}
        className="flex min-h-[450px] justify-center overflow-x-auto p-3 md:min-h-[700px] md:p-6"
      >
        {error ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileWarning size={42} className="text-red-400" />
            <p className="mt-3 font-semibold text-gray-700">
              PDF gagal dibuka
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Silakan muat ulang halaman.
            </p>
          </div>
        ) : (
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={() => setError(true)}
            loading={
              <div className="flex items-center gap-2 py-16 text-sm text-gray-500">
                <Loader2 className="animate-spin" size={20} />
                Memuat dokumen PDF...
              </div>
            }
            error={
              <p className="py-16 text-sm text-red-500">
                Tidak dapat memuat dokumen PDF.
              </p>
            }
          >
            {containerWidth > 0 && (
              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                scale={zoom}
                renderTextLayer
                renderAnnotationLayer
                className="shadow-lg"
                loading={
                  <div className="py-16 text-center text-sm text-gray-500">
                    Memuat halaman...
                  </div>
                }
              />
            )}
          </Document>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-between border-t border-gray-200 bg-white px-3 py-3">
        <button
          onClick={previousPage}
          disabled={pageNumber <= 1}
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-[#008FC5] hover:bg-blue-50 disabled:opacity-30"
        >
          <ChevronLeft size={16} />
          Sebelumnya
        </button>

        <span className="text-xs text-gray-500">
          Halaman {pageNumber} dari {numPages || "-"}
        </span>

        <button
          onClick={nextPage}
          disabled={!numPages || pageNumber >= numPages}
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-[#008FC5] hover:bg-blue-50 disabled:opacity-30"
        >
          Berikutnya
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
