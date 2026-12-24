
import Link from 'next/link';
import SiteHeader from './site-header';
import NewsSlider from './news-slider';
import ScrollReveal from './scroll-reveal';
import PublicationGallery from "@/components/publication-gallery";
import {
  ArrowRight,
  TrainFront,
  ShieldCheck,
  Users,
  Newspaper,
  CalendarDays,
  Images,
  ChevronRight,
  MapPin,
  Mail,
} from 'lucide-react';


const news = [
  {
    category: 'KEGIATAN ORGANISASI',
    title: 'Pengurus SPKA DPD 9 Jember Mengikuti Upacara Peringatan Hari Bela Negara ke-78 Tahun 2026',
    date: '19 Desember 2026',
    image: '/berita-hari-bela-negara-2.JPG',
    href: '/berita/hari-bela-negara',
  },
  {
    category: 'KEGIATAN ORGANISASI',
    title: 'SPKA DPD 9 Jember Tunjukkan Kepedulian, Jenguk Pak Encik di Jember Klinik',
    date: 'Kegiatan kepedulian SPKA',
    image: '/kunjungan-pak-encik-4.JPG.JPG',
    href: '/berita/kunjungan-pak-encik',
  },
  {
    category: 'BERITA ORGANISASI',
    title: 'Indra Dwi Kusuma Terpilih sebagai Ketua SPKA DPD 9 Jember Periode 2026–2029',
    date: '7 Desember 2026',
    image: '/berita-indra-dwi-kusuma.webp',
    href: '/berita/indra-dwi-kusuma',
  },
];

const announcements = [
  'Informasi dan agenda kegiatan organisasi',
  'Pemberitahuan rapat dan koordinasi pengurus',
  'Informasi penting bagi anggota SPKA',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

     {/* HEADER */}
<SiteHeader />

      {/* BERITA UTAMA */}
<NewsSlider />


{/* HERO */}
<section
  id="beranda"
  className="relative isolate overflow-hidden bg-[#008FC5]"
>
{/* BACKGROUND */}
<div
  className="absolute inset-0 z-0 bg-cover bg-center lg:bg-[center_45%]"
  style={{
    backgroundImage: "url('/hero-daop9-jember.png')",
  }}
/>


 {/* OVERLAY */}
<div className="absolute inset-0 z-10 bg-gradient-to-b from-[#003D5C]/85 via-[#007EAD]/80 to-[#008FC5]/90 lg:bg-gradient-to-r lg:from-[#007EAD]/95 lg:via-[#008FC5]/85 lg:to-[#00AFEF]/55" />

<div className="relative z-20 mx-auto grid min-h-[460px] max-w-7xl items-center px-4 py-12 sm:min-h-[540px] sm:px-5 sm:py-20 lg:min-h-[590px] lg:grid-cols-2 lg:px-8 lg:py-24">
    {/* KONTEN UTAMA */}
    <div className="max-w-2xl">

      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-sm sm:mb-7 sm:px-4 sm:text-xs">
        <span className="h-2 w-2 rounded-full bg-[#F58634]" />
        SERIKAT PEKERJA KERETA API
      </div>

     <h1 className="text-[30px] font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
        Bersatu dalam
        <span className="block text-[#FFD0A8]">
          Solidaritas.
        </span>
        Bergerak untuk
        <span className="block">
          Kesejahteraan.
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-7 text-white/90 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
        Membangun organisasi yang kuat, mempererat persaudaraan,
        serta memperjuangkan martabat dan kesejahteraan pekerja
        perkeretaapian di wilayah DPD 9 Jember.
      </p>

      {/* TOMBOL */}
      <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">

        <Link
          href="/profil"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#F58634] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#E87522] hover:shadow-xl sm:text-base"
        >
          Mengenal SPKA
          <ArrowRight size={18} className="ml-2" />
        </Link>

        <Link
          href="#berita"
         className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/70 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg sm:text-base"
        >
          Informasi Terbaru
        </Link>

      </div>
    </div>

    {/* KARTU IDENTITAS DESKTOP */}
    <div className="mt-10 flex justify-center lg:mt-0 lg:justify-end">
     <div className="w-full max-w-[320px] rounded-2xl border border-white/30 bg-white/15 p-5 text-white shadow-2xl backdrop-blur-md sm:max-w-xs sm:p-7">

        <img
          src="/logo-spka.png"
          alt="Logo SPKA"
          className="mb-5 w-52 rounded-lg bg-white p-2"
        />

        <div className="text-xs font-bold tracking-[3px] text-[#FFD0A8]">
          SERIKAT PEKERJA KERETA API
        </div>

        <div className="mt-3 text-2xl font-black">
          DPD 9 JEMBER
        </div>

        <p className="mt-3 text-sm leading-6 text-white/90">
          Satu organisasi, satu semangat, satu perjuangan untuk
          pekerja perkeretaapian.
        </p>

        <div className="mt-6 h-1 rounded-full bg-[#F58634]" />

        <div className="mt-4 text-xs tracking-widest text-white/90">
          SOLIDARITAS • PROFESIONALITAS • KESEJAHTERAAN
        </div>

      </div>
    </div>

  </div>
</section>

      {/* IDENTITAS ORGANISASI */}
      <section className="bg-[#00AFEF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-3 lg:px-8">

          {[
            {
              icon: Users,
              title: 'Solidaritas',
              desc: 'Memperkuat persatuan anggota.',
            },
            {
              icon: ShieldCheck,
              title: 'Perlindungan',
              desc: 'Menjaga hak dan martabat pekerja.',
            },
            {
              icon: TrainFront,
              title: 'Perkeretaapian',
              desc: 'Berkontribusi untuk kemajuan bersama.',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <item.icon size={32} className="shrink-0 text-white" />
              <div>
                <div className="font-extrabold text-white">
                  {item.title}
                </div>
                <div className="text-sm text-white/90">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

{/* PROFIL */}
<ScrollReveal>
<section
  id="profil"
 className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:gap-10 sm:px-5 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-24"
>
        <div>
          <div className="text-xs font-black tracking-[3px] text-[#F58634]">
            MENGENAL ORGANISASI
          </div>

          <h2 className="mt-4 text-3xl font-black leading-tight text-[#007EAD] sm:text-4xl">
            Bersama membangun organisasi yang kuat dan bermartabat.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            SPKA DPD 9 Jember merupakan bagian dari keluarga besar
            Serikat Pekerja Kereta Api. Portal ini menjadi pusat informasi
            organisasi, publikasi kegiatan, pengumuman, dan dokumentasi
            bagi anggota serta masyarakat.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Melalui komunikasi yang terbuka dan semangat kebersamaan,
            organisasi terus mendorong solidaritas, profesionalitas,
            serta kesejahteraan pekerja.
          </p>

        <Link
  href="#kontak"
  className="group mt-8 inline-flex items-center font-bold text-[#008FC5] transition-all duration-300 hover:translate-x-1 hover:text-[#F58634]"
>
  Hubungi organisasi
  <ArrowRight
    size={18}
    className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
  />
</Link>
        </div>

        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-2xl bg-[#F58634]" />

<img
  src="/ketua-umum-berpidato.png"
  alt="H. Edi Suryanto, Ketua Umum DPP SPKA, menyampaikan pidato dalam MUSDALUB SPKA DPD 9 Jember"
  className="relative h-[280px] w-full rounded-2xl object-cover object-center shadow-xl sm:h-[380px]"
/>

          <div className="absolute bottom-6 right-6 rounded-xl bg-[#00AFEF] p-5 text-white shadow-xl">
            <div className="text-xs tracking-widest text-white/90">
              SPKA
            </div>
            <div className="mt-1 text-xl font-black">
              DPD 9 JEMBER
            </div>
          </div>
        </div>
      </section>
  </ScrollReveal>
{/* PUBLIKASI KELUARGA BESAR SPKA */}
<PublicationGallery />

{/* BERITA */}
<ScrollReveal>
<section id="berita" className="bg-sky-50 px-4 py-12 sm:px-5 sm:py-20 lg:px-8 lg:py-24">

    {/* JUDUL */}
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-[10px] font-black tracking-[3px] text-[#F58634] sm:text-xs">
          KABAR ORGANISASI
        </div>

        <h2 className="mt-2 text-2xl font-black text-[#007EAD] sm:mt-3 sm:text-4xl">
          Berita & Informasi
        </h2>

        <p className="mt-2 text-sm text-slate-500 sm:mt-3 sm:text-base">
          Informasi dan perkembangan seputar organisasi.
        </p>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-sky-100 bg-white px-4 py-2 text-xs font-bold text-[#008FC5] sm:flex">
        <Newspaper size={17} />
        Portal Informasi SPKA
      </div>
    </div>

    {/* KARTU BERITA */}
    <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">

      {news.map((item) => (
        <article
          key={item.title}
          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* FOTO */}
          <Link
            href={item.href || '#'}
            className="relative block aspect-[16/9] overflow-hidden bg-sky-100"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute bottom-3 left-3 rounded-md bg-[#F58634] px-3 py-1.5 text-[9px] font-black tracking-wider text-white shadow sm:text-[10px]">
              {item.category}
            </div>
          </Link>

          {/* ISI BERITA */}
          <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">

            <p className="text-[11px] font-medium text-slate-400">
              {item.date}
            </p>

            <h3 className="mt-2 text-base font-extrabold leading-6 text-[#007EAD] transition group-hover:text-[#008FC5] sm:text-lg sm:leading-7">
              {item.title}
            </h3>

            <div className="mt-auto pt-5">
              <Link
                href={item.href || '#'}
                className="inline-flex items-center text-xs font-bold text-[#008FC5] transition hover:text-[#F58634] sm:text-sm"
              >
                Baca Selengkapnya
                <ChevronRight size={17} className="ml-1 transition group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </article>
      ))}

    </div>


</section>
      </ScrollReveal>



{/* FLYER PENGUMUMAN */}
<ScrollReveal>
  <section
    id="flyer-pengumuman"
    className="overflow-hidden bg-[#006B96] px-4 py-12 text-white sm:px-5 sm:py-20 lg:px-8 lg:py-24"
  >
    <div className="mx-auto max-w-7xl">

      {/* HEADER */}
      <div className="flex items-center gap-3 text-[#FFD0A8]">
        <Images size={22} />
        <span className="text-[10px] font-black tracking-[2.5px] sm:text-xs sm:tracking-[3px]">
          PUBLIKASI ORGANISASI
        </span>
      </div>

      <div className="mt-3 flex flex-col justify-between gap-4 sm:mt-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-2xl font-black sm:text-4xl">
            Flyer Pengumuman
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-7 text-white/80 sm:mt-3 sm:text-base">
            Kumpulan flyer, ucapan, apresiasi, dan informasi resmi
            keluarga besar SPKA DPD 9 Jember.
          </p>
        </div>

        <div className="hidden items-center gap-2 text-xs font-bold tracking-wider text-[#FFD0A8] sm:flex">
          SPKA DPD 9 JEMBER
          <ArrowRight size={17} />
        </div>
      </div>

      {/* GALERI FLYER */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">

        {[
          {
            image: "/birthday-ali-alfandi.jpg",
            title: "Selamat Ulang Tahun Ali Alfandi",
            category: "UCAPAN ORGANISASI",
          },
          {
            image: "/posko-nataru-2026-2027.jpg",
            title: "Selamat Bertugas Posko Nataru 2026/2027",
            category: "KEGIATAN ORGANISASI",
          },
          {
            image: "/apresiasi-pt-kai.jpg",
            title: "Terima Kasih Keluarga Besar PT KAI",
            category: "APRESIASI ORGANISASI",
          },
        ].map((item) => (
          <a
            key={item.image}
            href={item.image}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-2xl border border-white/15 bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:border-white/40 hover:shadow-2xl"
          >
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-white/10">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
              />

              <div className="absolute bottom-3 right-3 rounded-full bg-[#005B82]/90 px-3 py-2 text-[10px] font-bold text-white shadow-lg">
                Klik untuk memperbesar
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <span className="text-[9px] font-black tracking-wider text-[#FFD0A8] sm:text-[10px]">
                {item.category}
              </span>

              <h3 className="mt-2 text-sm font-black leading-6 text-white sm:text-base">
                {item.title}
              </h3>
            </div>
          </a>
        ))}

      </div>

    </div>
  </section>
</ScrollReveal>

      {/* GALERI */}
  <ScrollReveal>
      <section
        id="galeri"
       className="overflow-hidden bg-[#006B96] px-4 py-12 text-white sm:px-5 sm:py-20 lg:px-8 lg:py-24"
      >
       <div className="mx-auto max-w-7xl">

          {/* HEADER GALERI */}
          <div className="flex items-center gap-3 text-[#FFD0A8]">
            <Images size={22} />
            <span className="text-[10px] font-black tracking-[2.5px] sm:text-xs sm:tracking-[3px]">
              DOKUMENTASI ORGANISASI
            </span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:mt-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-black sm:text-4xl">
                Galeri Kegiatan
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-white/80 sm:mt-3 sm:text-base">
                Dokumentasi perjalanan, kebersamaan, dan aktivitas
                keluarga besar SPKA DPD 9 Jember.
              </p>
            </div>

            <div className="hidden items-center gap-2 text-xs font-bold tracking-wider text-[#FFD0A8] sm:flex">
              SPKA DPD 9 JEMBER
              <ArrowRight size={17} />
            </div>
          </div>

          {/* FOTO DOKUMENTASI */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-5 lg:grid-cols-3">

            {/* FOTO HARI BELA NEGARA */}
          <Link
  href="/berita/hari-bela-negara"
  className="group relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:border-white/40 hover:shadow-2xl lg:col-span-2 lg:aspect-[16/9]"
>
              <img
                src="/berita-hari-bela-negara-2.JPG"
                alt="Pengurus SPKA DPD 9 Jember mengikuti upacara Hari Bela Negara"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-3 sm:p-6">
                <span className="rounded-full bg-[#F58634] px-2.5 py-1 text-[9px] font-bold tracking-wider sm:text-[10px]">
                  KEGIATAN ORGANISASI
                </span>
                <h3 className="mt-2 text-sm font-black leading-5 sm:text-xl sm:leading-7">
                  Peringatan Hari Bela Negara ke-78
                </h3>
                <p className="mt-1 hidden text-xs text-white/80 sm:block">
                  Dokumentasi kegiatan SPKA DPD 9 Jember
                </p>
              </div>
            </Link>

            {/* FOTO KUNJUNGAN PAK ENCIK */}
            <Link
              href="/berita/kunjungan-pak-encik"
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src="/kunjungan-pak-encik-4.JPG.JPG"
                alt="Kunjungan pengurus SPKA DPD 9 Jember kepada Pak Encik"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-3 sm:p-5">
                <span className="text-[9px] font-bold tracking-wider text-[#FFD0A8]">
                  KEGIATAN SOSIAL
                </span>
                <h3 className="mt-1 text-xs font-black leading-5 sm:text-base">
                  Kepedulian dan Solidaritas SPKA
                </h3>
              </div>
            </Link>

            {/* FOTO KEGIATAN INDRa */}
            <Link
              href="/berita/indra-dwi-kusuma"
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src="/berita-indra-dwi-kusuma.webp"
                alt="Dokumentasi kegiatan organisasi SPKA DPD 9 Jember"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-3 sm:p-5">
                <span className="text-[9px] font-bold tracking-wider text-[#FFD0A8]">
                  BERITA ORGANISASI
                </span>
                <h3 className="mt-1 text-xs font-black leading-5 sm:text-base">
                  Kepengurusan SPKA DPD 9 Jember
                </h3>
              </div>
            </Link>

            {/* FOTO KETIGA HARI BELA NEGARA */}
            <Link
              href="/berita/hari-bela-negara"
             className="group relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl lg:col-span-1 lg:aspect-[4/5]"
            >
              <img
                src="/berita-hari-bela-negara-1.JPG"
                alt="Dokumentasi upacara Hari Bela Negara SPKA DPD 9 Jember"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-3 sm:p-5">
                <span className="text-[9px] font-bold tracking-wider text-[#FFD0A8]">
                  DOKUMENTASI
                </span>
                <h3 className="mt-1 text-sm font-black sm:text-base">
                  Kebersamaan Pengurus SPKA
                </h3>
              </div>
            </Link>

          </div>

          <div className="mt-6 text-center sm:mt-8">
            <Link
              href="/berita/hari-bela-negara"
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-xs font-bold text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#007EAD] hover:shadow-xl sm:text-sm"
            >
              Lihat Dokumentasi Kegiatan
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

        </div>
      </section>
    </ScrollReveal>

      {/* KONTAK */}
  <ScrollReveal>
      <section
        id="kontak"
        className="bg-sky-50 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">

          <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm">

            <div className="grid gap-7 p-5 sm:p-8 md:grid-cols-2 md:items-center md:p-10 lg:p-12">

              {/* INFORMASI ORGANISASI */}
              <div>
                <div className="text-[10px] font-black tracking-[2.5px] text-[#F58634] sm:text-xs sm:tracking-[3px]">
                  TERHUBUNG DENGAN KAMI
                </div>

                <h2 className="mt-3 text-2xl font-black text-[#007EAD] sm:text-3xl">
                  SPKA DPD 9 Jember
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                  Portal informasi dan komunikasi organisasi
                  Serikat Pekerja Kereta Api DPD 9 Jember.
                  Bersama membangun solidaritas dan kesejahteraan
                  pekerja perkeretaapian.
                </p>
              </div>

              {/* INFORMASI KONTAK */}
              <div className="space-y-4 rounded-xl bg-sky-50 p-5 sm:p-6">

                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#F58634] shadow-sm">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-400">
                      WILAYAH KERJA
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#007EAD]">
                      Daop 9 Jember
                    </div>
                  </div>
                </div>

                <div className="h-px bg-sky-100" />

                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#F58634] shadow-sm">
                    <Mail size={19} />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-400">
                      INFORMASI
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#007EAD]">
                      Portal Resmi SPKA DPD 9 Jember
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
</ScrollReveal>
      {/* FOOTER */}
      <footer className="bg-[#005B82] py-8 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            {/* IDENTITAS */}
            <div className="flex items-center gap-3">
              <img
                src="/logo-spka.png"
                alt="Logo SPKA"
                className="h-12 w-16 rounded-lg bg-white p-1 object-contain sm:h-14 sm:w-20"
              />

              <div>
                <div className="text-sm font-black tracking-wider sm:text-base">
                  SPKA DPD 9 JEMBER
                </div>
                <div className="mt-1 text-[9px] leading-4 text-white/70 sm:text-xs">
                  Solidaritas • Profesionalitas • Kesejahteraan
                </div>
              </div>
            </div>

           {/* LOGIN ADMIN */}
<Link
  href="/login/admin"
  className="group inline-flex w-fit items-center gap-2 text-xs font-semibold text-white/70 transition-colors duration-300 hover:text-[#FFD0A8] sm:text-sm"
>
  Login Admin
  <ArrowRight
    size={15}
    className="transition-transform duration-300 group-hover:translate-x-1"
  />
</Link>
          </div>

          <div className="my-6 h-px bg-white/15" />

          <div className="flex flex-col gap-2 text-[10px] leading-5 text-white/65 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
            <p>
              © {new Date().getFullYear()} SPKA DPD 9 Jember.
              Seluruh hak cipta dilindungi.
            </p>

            <p>
              Solidaritas • Profesionalitas • Kesejahteraan
            </p>
          </div>

        </div>
      </footer>
    </main>
  );
}
