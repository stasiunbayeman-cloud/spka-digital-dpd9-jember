
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const flyers = [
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
];

export default function FlyerCarousel() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) => (current + 1) % flyers.length);
  };

  const previous = () => {
    setActive((current) =>
      (current - 1 + flyers.length) % flyers.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % flyers.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto mt-7 w-full max-w-3xl sm:mt-10">

      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-xl sm:p-5">

        <div className="relative flex min-h-[320px] items-center justify-center sm:min-h-[520px]">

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
              <a
                href={flyer.image}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full w-full flex-col items-center justify-center"
              >
                <img
                  src={flyer.image}
                  alt={flyer.title}
                  className="max-h-[420px] w-auto max-w-full rounded-lg object-contain sm:max-h-[560px]"
                />

                <div className="mt-3 text-center">
                  <span className="text-[9px] font-black tracking-wider text-[#FFD0A8] sm:text-xs">
                    {flyer.category}
                  </span>
                  <h3 className="mt-1 text-xs font-bold text-white sm:text-base">
                    {flyer.title}
                  </h3>
                </div>
              </a>
            </div>
          ))}

        </div>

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

      <p className="mt-2 text-center text-[10px] text-white/60">
        Flyer berganti otomatis setiap 3 detik
      </p>

    </div>
  );
}
