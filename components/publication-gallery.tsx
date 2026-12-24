
"use client";

import { useEffect, useState } from "react";
import { X, Maximize2, Images } from "lucide-react";

const publications = [
  {
    title: "Selamat Ulang Tahun Ali Alfandi",
    category: "UCAPAN ORGANISASI",
    date: "23 Desember 2026",
    description:
      "Keluarga Besar Serikat Pekerja Kereta Api mengucapkan selamat ulang tahun kepada Ali Alfandi, Vice President Daop 7 Madiun.",
    image: "/birthday-ali-alfandi.jpg",
  },
  {
    title: "Selamat Bertugas Posko Nataru 2026/2027",
    category: "KEGIATAN ORGANISASI",
    date: "Desember 2026",
    description:
      "Apresiasi SPKA DPD 9 Jember kepada seluruh insan perkeretaapian yang menjalankan tugas dalam pelayanan Posko Natal dan Tahun Baru.",
    image: "/posko-nataru-2026-2027.jpg",
  },
  {
    title: "Terima Kasih Keluarga Besar PT KAI",
    category: "APRESIASI ORGANISASI",
    date: "Desember 2026",
    description:
      "Ungkapan terima kasih atas sinergi dan dukungan fasilitas perjalanan kereta api bagi para pensiunan.",
    image: "/apresiasi-pt-kai.jpg",
  },
];

export default function PublicationGallery() {
  const [selected, setSelected] = useState<
    (typeof publications)[number] | null
  >(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <section
        id="publikasi"
        className="bg-white px-4 py-14 sm:px-5 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 text-[#F58634]">
            <Images size={23} />
            <span className="text-[10px] font-black tracking-[3px] sm:text-xs">
              PUBLIKASI KELUARGA BESAR
            </span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:mt-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-black text-[#007EAD] sm:text-4xl">
                Informasi & Publikasi SPKA
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                Ucapan, apresiasi, dan informasi kegiatan keluarga besar
                Serikat Pekerja Kereta Api DPD 9 Jember.
              </p>
            </div>

            <span className="w-fit rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-[#008FC5]">
              SPKA DPD 9 JEMBER
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publications.map((item) => (
              <article
                key={item.image}
                className="group overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="relative block w-full bg-slate-100 p-2"
                  aria-label={`Perbesar poster ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="mx-auto h-[430px] w-full object-contain transition duration-300 group-hover:scale-[1.01] sm:h-[470px]"
                  />

                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#0B2948]/90 px-3 py-2 text-xs font-semibold text-white shadow-lg">
                    <Maximize2 size={14} />
                    Perbesar poster
                  </span>
                </button>

                <div className="p-5">
                  <span className="text-[10px] font-black tracking-wider text-[#F58634]">
                    {item.category}
                  </span>

                  <h3 className="mt-2 text-lg font-extrabold leading-6 text-[#007EAD]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.date}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="mt-4 text-sm font-bold text-[#008FC5] transition hover:text-[#F58634]"
                  >
                    Lihat poster lengkap →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-3 sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
            aria-label="Tutup poster"
          >
            <X size={24} />
          </button>

          <div
            className="flex h-full w-full max-w-5xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[82vh] max-w-full object-contain"
            />

            <p className="mt-3 text-center text-sm font-semibold text-white">
              {selected.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
