
import Link from 'next/link';
import SiteHeader from './site-header';
import NewsSlider from './news-slider';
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
    className="absolute inset-0 -z-20 bg-cover bg-center lg:bg-[center_55%]"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=2000&q=90')",
    }}
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#003D5C]/75 via-[#007EAD]/85 to-[#008FC5]/95 lg:bg-gradient-to-r lg:from-[#007EAD]/95 lg:via-[#008FC5]/85 lg:to-[#00AFEF]/55" />

  <div className="mx-auto grid min-h-[500px] max-w-7xl items-center px-5 py-16 sm:min-h-[540px] sm:py-20 lg:min-h-[590px] lg:grid-cols-2 lg:px-8 lg:py-24">

    {/* KONTEN UTAMA */}
    <div className="max-w-2xl">

      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-sm sm:mb-7 sm:px-4 sm:text-xs">
        <span className="h-2 w-2 rounded-full bg-[#F58634]" />
        SERIKAT PEKERJA KERETA API
      </div>

      <h1 className="text-[36px] font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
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
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#F58634] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#E87522] sm:text-base"
        >
          Mengenal SPKA
          <ArrowRight size={18} className="ml-2" />
        </Link>

        <Link
          href="#berita"
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/70 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15 sm:text-base"
        >
          Informasi Terbaru
        </Link>

      </div>
    </div>

    {/* KARTU IDENTITAS DESKTOP */}
    <div className="hidden lg:flex lg:justify-end">
      <div className="max-w-xs rounded-2xl border border-white/30 bg-white/15 p-7 text-white shadow-2xl backdrop-blur-md">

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
      <section
        id="profil"
        className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-8"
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
            className="mt-8 inline-flex items-center font-bold text-[#008FC5] hover:text-[#F58634]"
          >
            Hubungi organisasi
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-2xl bg-[#F58634]" />

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85"
            alt="Ilustrasi kegiatan dan komunikasi organisasi"
            className="relative h-[380px] w-full rounded-2xl object-cover shadow-xl"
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


{/* BERITA */}
<section id="berita" className="bg-sky-50 py-14 sm:py-20 lg:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">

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

  </div>
</section>


      {/* PENGUMUMAN */}
      <section
        id="pengumuman"
        className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8"
      >
        <div>
          <div className="text-xs font-black tracking-[3px] text-[#F58634]">
            INFORMASI RESMI
          </div>

          <h2 className="mt-3 text-3xl font-black text-[#007EAD] sm:text-4xl">
            Pengumuman Organisasi
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Pusat informasi agenda, pemberitahuan, dan pengumuman resmi
            SPKA DPD 9 Jember.
          </p>
        </div>

        <div className="space-y-4">
          {announcements.map((title, index) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-xl border border-sky-100 p-5 transition hover:border-[#F58634]"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-sky-100 text-[#008FC5]">
                <CalendarDays size={23} />
              </div>

              <div className="flex-1">
                <div className="text-[10px] font-bold tracking-widest text-[#F58634]">
                  PENGUMUMAN {String(index + 1).padStart(2, '0')}
                </div>

                <div className="mt-1 font-bold text-[#007EAD]">
                  {title}
                </div>
              </div>

              <ChevronRight className="text-slate-400" />
            </div>
          ))}

          <p className="text-xs text-slate-400">
            Contoh kategori pengumuman. Belum merupakan pemberitahuan resmi.
          </p>
        </div>
      </section>

      {/* GALERI */}
      <section
        id="galeri"
        className="bg-[#007EAD] py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="flex items-center gap-3 text-[#FFD0A8]">
            <Images size={23} />
            <span className="text-xs font-black tracking-[3px]">
              DOKUMENTASI ORGANISASI
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Galeri Kegiatan
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-white/80">
            Dokumentasi perjalanan, kebersamaan, dan aktivitas keluarga
            besar SPKA DPD 9 Jember.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'photo-1474487548417-781cb71495f3',
              'photo-1500530855697-b586d89ba3ee',
              'photo-1516321318423-f06f85e504b3',
            ].map((photo, index) => (
              <div
                key={photo}
                className="overflow-hidden rounded-xl border border-white/20"
              >
                <img
                  src={`https://images.unsplash.com/${photo}?w=800&q=85`}
                  alt={`Contoh visual galeri ${index + 1}`}
                  className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-white/70">
            Foto di atas adalah gambar ilustrasi. Nantinya gunakan
            dokumentasi asli kegiatan SPKA DPD 9 Jember.
          </p>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="bg-sky-50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-2xl border border-sky-100 bg-white p-8 shadow-sm md:flex md:items-center md:justify-between md:p-12">

            <div>
              <div className="text-xs font-black tracking-[3px] text-[#F58634]">
                TERHUBUNG DENGAN KAMI
              </div>

              <h2 className="mt-3 text-3xl font-black text-[#007EAD]">
                SPKA DPD 9 Jember
              </h2>

              <p className="mt-3 max-w-xl leading-7 text-slate-500">
                Portal informasi dan komunikasi organisasi Serikat
                Pekerja Kereta Api DPD 9 Jember.
              </p>
            </div>

            <div className="mt-8 space-y-3 text-sm text-slate-600 md:mt-0">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[#F58634]" />
                Wilayah Daop 9 Jember
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#F58634]" />
                Kontak resmi organisasi
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#006B96] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">

          <div className="flex items-center gap-3">
            <img
              src="/logo-spka.png"
              alt="Logo SPKA"
              className="h-14 w-20 rounded bg-white p-1 object-contain"
            />

            <div>
              <div className="font-black tracking-wider">
                SPKA DPD 9 JEMBER
              </div>
              <div className="text-xs text-white/75">
                Solidaritas • Profesionalitas • Kesejahteraan
              </div>
            </div>
          </div>

          <div className="text-xs text-white/70">
            © {new Date().getFullYear()} SPKA DPD 9 Jember.
            Seluruh hak cipta dilindungi.
          </div>

          <Link
            href="/login"
            className="text-sm font-bold text-[#FFD0A8] transition hover:text-white"
          >
            Login Pengurus
            <ArrowRight className="ml-1 inline" size={16} />
          </Link>
        </div>
      </footer>
    </main>
  );
}
