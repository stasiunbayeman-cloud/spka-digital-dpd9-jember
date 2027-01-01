
"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  X,
} from "lucide-react";

const flyers = [
    {
    image: "/ucapan-tahun-baru-2027-spka-dpd9.jpg",
    title: "Selamat Tahun Baru 2027, Keluarga Besar SPKA DPD 9 Jember",
    category: "UCAPAN ORGANISASI",
  },
  {
    image: "/forfeo-spka-mini-soccer-2027.JPG",
    title: "FORFEO SPKA 2027 - Mini Soccer",
    category: "KEGIATAN OLAHRAGA",
  },

    {
    image: "/dukungan-spka-posko-nataru-2026-2027.jpg",
    title: "Dukungan SPKA dalam Posko Angkutan Natal 2026 dan Tahun Baru 2027",
    category: "KEGIATAN ORGANISASI",
  },
  {
    image: "/dukungan-spka-posko-nataru-dpd-jember-2026-2027.jpg",
    title: "Dukungan SPKA DPD Jember dan DPC Kantor Daop untuk Posko Nataru 2026/2027",
    category: "KEGIATAN ORGANISASI",
  },
  {
    image: "/birthday-ali-alfandi.JPG",
    title: "Selamat Ulang Tahun Ali Alfandi",
    category: "UCAPAN ORGANISASI",
  },
  {
    image: "/posko-nataru-2026-2027.JPG",
    title: "Selamat Bertugas Posko Nataru 2026/2027",
    category: "KEGIATAN ORGANISASI",
  },
  {
    image: "/apresiasi-pt-kai.JPG",
    title: "Terima Kasih Keluarga Besar PT KAI",
    category: "APRESIASI ORGANISASI",
  },
  {
  image: "/natal-tahun-baru-2027.JPG",
  title: "Selamat Hari Natal dan Tahun Baru 2027",
  category: "UCAPAN ORGANISASI",
},
];

export default function FlyerCarousel() {
  const [active, setActive] = useState(0);
  const [selectedFlyer, setSelectedFlyer] = useState<number | null>(null);

  const next = () => {
    setActive((current) => (current + 1) % flyers.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + flyers.length) % flyers.length);
  };

  // Otomatis berganti setiap 3 detik.
  // Berhenti sementara ketika flyer diperbesar.
  useEffect(() => {
    if (selectedFlyer !== null) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % flyers.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [selectedFlyer]);

  const downloadFlyer = (index: number) => {
    const flyer = flyers[index];
    const link = document.createElement("a");

    link.href = flyer.image;
    link.download = flyer.image.split("/").pop() || "flyer.JPG";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="mx-auto mt-7 w-full max-w-3xl sm:mt-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-xl sm:p-5">

          {/* AREA FLYER */}
          <div className="relative flex min-h-[360px] items-center justify-center sm:min-h-[580px]">
            {flyers.map((flyer, index) => (
              <div
                key={flyer.image}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
                  index === active
                    ? "translate-x-0 opacity-100"
                    : index < active
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
                }`}
              >
                {/* GAMBAR FLYER */}
                <button
                  type="button"
                  onClick={() => setSelectedFlyer(index)}
                  aria-label={`Perbesar ${flyer.title}`}
                  className="group flex min-h-0 w-full flex-1 flex-col items-center justify-center"
                >
                  <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                    <img
                      src={flyer.image}
                      alt={flyer.title}
                      className="max-h-[320px] w-auto max-w-full rounded-lg object-contain shadow-lg transition duration-300 group-hover:scale-[1.02] sm:max-h-[510px]"
                    />

                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#005B82]/90 px-3 py-2 text-[10px] font-bold text-white shadow-lg sm:text-xs">
                      <Maximize2 size={13} />
                      Perbesar flyer
                    </span>
                  </div>

                  <div className="mt-3 shrink-0 text-center">
                    <span className="text-[9px] font-black tracking-wider text-[#FFD0A8] sm:text-xs">
                      {flyer.category}
                    </span>
                    <h3 className="mt-1 text-xs font-bold text-white sm:text-base">
                      {flyer.title}
                    </h3>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {/* TOMBOL NAVIGASI */}
          <button
            type="button"
            onClick={previous}
            aria-label="Flyer sebelumnya"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#005B82]/90 p-2 text-white shadow-lg transition hover:bg-[#F58634] sm:left-4 sm:p-3"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Flyer berikutnya"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#005B82]/90 p-2 text-white shadow-lg transition hover:bg-[#F58634] sm:right-4 sm:p-3"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* INDIKATOR SLIDE */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {flyers.map((flyer, index) => (
            <button
              key={flyer.image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Tampilkan flyer ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-7 bg-[#F58634]"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

    
      </div>

      {/* MODAL PERBESAR FLYER */}
      {selectedFlyer !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          onClick={() => setSelectedFlyer(null)}
        >
          <div
            className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {/* TOMBOL TUTUP */}
            <button
              type="button"
              onClick={() => setSelectedFlyer(null)}
              aria-label="Tutup gambar"
              className="absolute right-1 top-1 z-20 rounded-full bg-white/15 p-3 text-white transition hover:bg-red-500"
            >
              <X size={22} />
            </button>

            {/* GAMBAR UKURAN BESAR */}
            <img
              src={flyers[selectedFlyer].image}
              alt={flyers[selectedFlyer].title}
              className="max-h-[78vh] max-w-full rounded-lg object-contain"
            />

            {/* JUDUL */}
            <h3 className="mt-3 text-center text-sm font-bold text-white sm:text-base">
              {flyers[selectedFlyer].title}
            </h3>

            {/* TOMBOL DOWNLOAD */}
            <button
              type="button"
              onClick={() => downloadFlyer(selectedFlyer)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F58634] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-600"
            >
              <Download size={18} />
              Download Flyer
            </button>
          </div>
        </div>
      )}
    </>
  );
}
