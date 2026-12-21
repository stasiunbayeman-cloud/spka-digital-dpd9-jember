
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Users,
  Network,
  MapPin,
  ShieldCheck,
  BriefcaseBusiness,
  Scale,
  HeartHandshake,
  Megaphone,
  Trophy,
  Shield,
  MessageSquareText,
} from 'lucide-react';

const leaders = [
  { role: 'Ketua DPD', name: 'Indra Dwi Kusuma' },
  { role: 'Ketua 1', name: 'Bagus Taufiqurrohman' },
  { role: 'Ketua 2', name: 'Ahmad Zahroni' },
  { role: 'Ketua 3', name: 'Aris Rimbawan' },
];

const secretariat = [
  { role: 'Sekretaris 1', name: 'Rusdi Kurniawan' },
  { role: 'Sekretaris 2', name: 'Maulana Yahya Bimaseno' },
];

const treasurers = [
  { role: 'Bendahara 1', name: 'Supriyadi' },
  { role: 'Bendahara 2', name: 'Daniel Dwi N' },
];

const departments = [
  {
    number: 1,
    title: 'Organisasi, Kaderisasi & Keanggotaan',
    leader: 'Imam Arifin Gozali',
    icon: Users,
    summary: 'Pengelolaan organisasi, kaderisasi, dan administrasi keanggotaan.',
    members: [
      ['Seksi Acara', 'Welli Ananda'],
      ['Seksi Kegiatan', 'Bimo Eko Ardi P'],
      ['Seksi Pengembangan SDM', 'Faqih Putra Darmawan'],
      ['Seksi Data Anggota & Sistem Organisasi', 'Machrus Izunnahdi'],
      ['Seksi Pekerja Muda', 'Gianini Hemalila'],
    ],
  },
  {
    number: 2,
    title: 'Advokasi Hukum & Hubungan Industrial',
    leader: 'Lucky Andrea',
    icon: Scale,
    summary: 'Pendampingan hukum anggota, pengawasan PKB, dan hubungan industrial.',
    members: [
      ['Seksi Pembelaan & Pendampingan Anggota', 'Agus Permana Putra'],
      ['Seksi Pengawasan PKB & Regulasi', 'Pristian Eko N'],
      ['Seksi LKS Bipartit', 'Fandy Prabowo Eka'],
      ['Seksi Hubungan Industrial', 'Eryko Septiady D'],
    ],
  },
  {
    number: 3,
    title: 'Kesejahteraan, K3 & Sosial',
    leader: 'Dr. Yoka Bismayuda P',
    icon: HeartHandshake,
    summary: 'Pengawalan kesejahteraan, keselamatan kerja, kesehatan, dan solidaritas sosial.',
    members: [
      ['Seksi Kesejahteraan & Ekonomi', 'Hermawan'],
      ['Seksi Keselamatan Kerja', 'Didit TNC'],
      ['Seksi Kesehatan Kerja', 'Utbah Yusroni M'],
      ['Seksi Sosial dan Tanggap Bencana', 'Ogy Chandra R'],
    ],
  },
  {
    number: 4,
    title: 'Komunikasi, Media & Humas',
    leader: "Moch Ma'ruf",
    icon: Megaphone,
    summary: 'Publikasi digital, konten visual, dan hubungan kelembagaan.',
    members: [
      ['Seksi Publikasi Digital', 'A Nizar'],
      ['Seksi Hubungan Eksternal', 'Fahmi Agus PS'],
      ['Seksi Design Grafis dan Konten Visual', 'Bagus DS'],
    ],
  },
  {
    number: 5,
    title: 'Minat Bakat, Olahraga, Seni & Pekerja Perempuan',
    leader: 'Alief Ibnu Afandi',
    icon: Trophy,
    summary: 'Pengembangan minat bakat, olahraga, seni, dan perlindungan pekerja perempuan.',
    members: [
      ['Seksi Olahraga', 'Jefri Pradiansyah'],
      ['Seksi Kesenian dan Hobi Kreatif', 'Eza Widi Andika'],
      ['Seksi Pekerja Perempuan', 'Ariestia Ika W'],
    ],
  },
  {
    number: 6,
    title: 'Keamanan dan Protokoler',
    leader: 'Aris Dwi Wicaksono',
    icon: Shield,
    summary: 'Pengamanan agenda organisasi, deteksi dini, dan koordinasi tanggap darurat.',
    members: [
      ['Seksi Pengaman Agenda & Satgas Organisasi', 'Nofian Bagus W'],
      ['Seksi Tanggap Darurat & Koordinasi Lintas Barat', 'Prasetyo Eko H'],
      ['Seksi Tanggap Darurat & Koordinasi Lintas Timur', 'Eddy Sudrajat'],
      ['Seksi Deteksi Dini & Perlindungan Keamanan Anggota', 'Iqbal Amali'],
    ],
  },
  {
    number: 7,
    title: 'Aspirasi Anggota',
    leader: 'Syam Nendi P',
    icon: MessageSquareText,
    summary: 'Penjaringan aspirasi, verifikasi kajian, dan pengawalan tindak lanjut.',
    members: [
      ['Seksi Penjaringan dan Kanal Aspirasi', 'Maulana Haidir'],
      ['Seksi Verifikasi dan Pengkajian Aspirasi', 'Masardi Sukma Ragenda'],
      ['Seksi Pengawalan Tindak Lanjut dan Umpan Balik', 'M Bastian Arif'],
    ],
  },
];

const zones = [
  {
    title: 'Zona Barat',
    station: 'Stasiun Pasuruan (PS)',
    area: 'DPC Pasuruan – DPC Probolinggo – DPC Tanggul',
  },
  {
    title: 'Zona Tengah',
    station: 'Stasiun Jember (JR)',
    area: 'DPC Jember – DPC Kantor Daop',
  },
  {
    title: 'Zona Timur',
    station: 'Stasiun Ketapang (KTG)',
    area: 'DPC Kalisat – DPC Kalibaru – DPC Ketapang',
  },
];

function CountUp({
  end,
  duration = 800,
}: {
  end: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <>{String(count).padStart(2, '0')}</>;
}

export default function StrukturOrganisasi() {
  const [opened, setOpened] = useState<number[]>([1]);

  function toggleDepartment(number: number) {
    setOpened((current) =>
      current.includes(number)
        ? current.filter((item) => item !== number)
        : [...current, number]
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B2948] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#00AFEF]/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#F58634]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>

          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest text-orange-300">
              <ShieldCheck size={15} />
              PERIODE 2026–2029
            </div>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Struktur Organisasi
              <span className="mt-2 block text-[#00AFEF]">
                SPKA DPD 9 Jember
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Susunan personalia pengurus, bidang koordinasi, dan pelaksana
              organisasi dalam mengawal aspirasi serta kesejahteraan pekerja
              kereta api di wilayah Daop 9 Jember.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#bagan"
                className="rounded-lg bg-[#F58634] px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Lihat Bagan Organisasi
              </a>
              <a
                href="#bidang"
                className="rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Lihat 7 Bidang
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { number: 8, label: 'Pengurus Harian', icon: Users },
            { number: 7, label: 'Koordinator Bidang', icon: Network },
            { number: 26, label: 'Personalia Seksi', icon: BriefcaseBusiness },
            { number: 41, label: 'Total Pengurus', icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#00AFEF]/40 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F7FC] text-[#008FC5] transition-all duration-300 group-hover:bg-[#008FC5] group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    SPKA
                  </span>
                </div>

                <p className="mt-5 text-3xl font-black tabular-nums text-[#008FC5] md:text-4xl">
                  <CountUp end={item.number} />
                </p>

                <p className="mt-2 text-sm font-semibold text-slate-500">
                  {item.label}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F58634] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </section>

      {/* BAGAN ORGANISASI */}
      <section
        id="bagan"
        className="mx-auto max-w-7xl scroll-mt-8 px-5 py-14 md:px-8 md:py-20"
      >
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58634]">
            Susunan kepengurusan
          </p>
          <h2 className="mt-2 text-3xl font-black text-[#0B2948] md:text-4xl">
            Bagan Struktur Organisasi
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
            Susunan pimpinan, unsur pendukung, dan tujuh bidang SPKA DPD 9
            Jember periode 2026–2029.
          </p>
        </div>

        {/* KETUA DPD */}
        <div className="mx-auto max-w-md">
          <div className="relative overflow-hidden rounded-2xl border border-[#00AFEF]/30 bg-[#0B2948] p-6 text-center text-white shadow-xl">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#00AFEF]/20 blur-2xl" />
            <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#FFD0A8]">
              <Users size={30} />
            </div>
            <p className="relative text-xs font-bold tracking-[0.2em] text-orange-300">
              KETUA DPD
            </p>
            <h3 className="relative mt-2 text-xl font-black md:text-2xl">
              {leaders[0].name}
            </h3>
            <p className="relative mt-2 text-sm text-slate-300">
              Pimpinan SPKA DPD 9 Jember
            </p>
          </div>
        </div>

        {/* GARIS KE TIGA KETUA */}
        <div className="mx-auto h-8 w-0.5 bg-[#00AFEF]" />
        <div className="mx-auto hidden h-0.5 w-2/3 bg-[#00AFEF] md:block" />

        {/* TIGA KETUA */}
        <div className="grid gap-4 md:grid-cols-3">
          {leaders.slice(1).map((person) => (
            <div key={person.role} className="relative">
              <div className="mx-auto hidden h-6 w-0.5 bg-[#00AFEF] md:block" />
              <div className="rounded-2xl border border-sky-100 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFEF]/50 hover:shadow-lg">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7FC] text-[#008FC5]">
                  <Users size={22} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F58634]">
                  {person.role}
                </p>
                <h3 className="mt-2 font-extrabold text-[#0B2948]">
                  {person.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* UNSUR PENDUKUNG */}
        <div className="mx-auto mt-12 mb-6 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58634]">
            Unsur pendukung organisasi
          </p>
          <h3 className="mt-2 text-2xl font-black text-[#0B2948]">
            Kesekretariatan & Bendahara
          </h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sky-100 bg-[#E8F7FC] p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-[#008FC5]">
              <BriefcaseBusiness size={24} />
              <h3 className="font-black text-[#0B2948]">Kesekretariatan</h3>
            </div>
            <div className="space-y-3">
              {secretariat.map((person) => (
                <div
                  key={person.role}
                  className="rounded-xl border border-sky-100 bg-white p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F58634]">
                    {person.role}
                  </p>
                  <p className="mt-1 font-bold text-[#0B2948]">
                    {person.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-[#F58634]">
              <Network size={24} />
              <h3 className="font-black text-[#0B2948]">Bendahara</h3>
            </div>
            <div className="space-y-3">
              {treasurers.map((person) => (
                <div
                  key={person.role}
                  className="rounded-xl border border-orange-100 bg-white p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F58634]">
                    {person.role}
                  </p>
                  <p className="mt-1 font-bold text-[#0B2948]">
                    {person.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      
        {/* TUJUH KOORDINATOR BIDANG */}
        <div className="mt-14 mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58634]">
            Pelaksana teknis organisasi
          </p>
          <h3 className="mt-2 text-2xl font-black text-[#0B2948] md:text-3xl">
            Tujuh Koordinator Bidang
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-500">
            Koordinator bidang menjalankan fungsi dan program kerja sesuai
            lingkup tugas masing-masing.
          </p>
        </div>

        {/* GARIS PENGHUBUNG UTAMA */}
        <div className="mx-auto h-8 w-0.5 bg-[#00AFEF]" />

        {/* KARTU TUJUH KOORDINATOR BIDANG */}
        <div className="mx-auto max-w-5xl space-y-8">
          {[departments.slice(0, 3), departments.slice(3, 6), departments.slice(6, 7)].map(
            (row, rowIndex) => (
              <div key={rowIndex} className="relative">
                {/* GARIS HORIZONTAL DESKTOP */}
                <div className="absolute left-[16.666%] right-[16.666%] top-0 hidden h-0.5 bg-[#00AFEF] lg:block" />

                <div
                  className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                    row.length === 1
                      ? 'lg:grid-cols-1'
                      : 'lg:grid-cols-3'
                  }`}
                >
                  {row.map((department, index) => {
                    const Icon = department.icon;

                    return (
                      <div key={department.number} className="relative">
                        {/* CABANG GARIS DESKTOP */}
                        <div className="mx-auto hidden h-7 w-0.5 bg-[#00AFEF] lg:block" />

                        {/* GARIS MOBILE: TANPA CABANG MENYILANG */}
                        <div className="mx-auto mb-3 h-5 w-0.5 bg-[#00AFEF] lg:hidden" />

                        <div className="group relative h-full min-h-[190px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFEF]/50 hover:shadow-xl">
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F7FC] text-[#008FC5] transition-colors group-hover:bg-[#008FC5] group-hover:text-white">
                              <Icon size={24} />
                            </div>

                            <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-black tracking-wider text-[#F58634]">
                              BIDANG {String(department.number).padStart(2, '0')}
                            </span>
                          </div>

                          <h4 className="min-h-12 font-black leading-6 text-[#0B2948]">
                            {department.title}
                          </h4>

                          <div className="mt-4 border-t border-slate-100 pt-3">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Koordinator Bidang
                            </p>
                            <p className="mt-1 font-bold text-[#008FC5]">
                              {department.leader}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
                            <Users size={15} className="text-[#F58634]" />
                            {department.members.length} Personalia Seksi
                          </div>

                          <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F58634] transition-all duration-500 group-hover:w-full" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>
</section>



      {/* DETAIL PERSONALIA BIDANG */}
      <section
        id="bidang"
        className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 md:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58634]">
              Pelaksana teknis organisasi
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#0B2948] md:text-4xl">
              Detail Personalia 7 Bidang
            </h2>
            <p className="mt-3 max-w-2xl text-slate-500">
              Pilih bidang untuk melihat ketua bidang dan susunan personalia seksi.
            </p>
          </div>
          <div className="rounded-xl bg-[#0B2948] px-4 py-3 text-sm font-semibold text-white">
            26 Personalia Seksi
          </div>
        </div>

        <div className="space-y-4">
          {departments.map((department) => {
            const Icon = department.icon;
            const isOpen = opened.includes(department.number);

            return (
              <article
                key={department.number}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggleDepartment(department.number)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 p-5 text-left md:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7FC] text-[#008FC5]">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F58634]">
                      Koordinator Bidang {department.number}
                    </p>
                    <h3 className="mt-1 text-base font-extrabold text-[#0B2948] md:text-lg">
                      {department.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Ketua Bidang:{' '}
                      <span className="font-semibold text-slate-700">
                        {department.leader}
                      </span>
                    </p>
                  </div>

                  <div className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500 sm:block">
                    {department.members.length} Seksi
                  </div>

                  {isOpen ? (
                    <ChevronUp className="shrink-0 text-[#008FC5]" />
                  ) : (
                    <ChevronDown className="shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5 md:p-6">
                    <p className="mb-5 max-w-3xl text-sm leading-7 text-slate-600">
                      {department.summary}
                    </p>

                    <div className="grid gap-3 md:grid-cols-2">
                      {department.members.map(([role, name]) => (
                        <div
                          key={role}
                          className="rounded-xl border border-slate-200 bg-white p-4"
                        >
                          <p className="text-xs font-bold uppercase tracking-wide text-[#008FC5]">
                            {role}
                          </p>
                          <p className="mt-2 font-bold text-[#0B2948]">
                            {name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* ZONA WILAYAH */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58634]">
              Rentang kendali geografis
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#0B2948] md:text-4xl">
              Pembagian Tiga Zona Wilayah
            </h2>
            <p className="mt-3 text-slate-500">
              Koordinasi wilayah dari Pasuruan hingga Ketapang.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {zones.map((zone) => (
              <div
                key={zone.title}
                className="rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFEF]/50 hover:shadow-lg"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7FC] text-[#008FC5]">
                  <MapPin size={22} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F58634]">
                  {zone.title}
                </p>
                <h3 className="mt-2 text-xl font-black text-[#0B2948]">
                  {zone.station}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {zone.area}
                </p>
                <div className="mt-5 h-1 w-16 rounded-full bg-[#00AFEF]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="bg-[#0B2948] px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
            SPKA DPD 9 Jember
          </p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            Solid Mengawal Pekerja Daop 9
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            Sinergi lintas Pasuruan hingga Ketapang untuk kesejahteraan bersama.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F58634] px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>
        </div>
      </section>
    </main>
  );
}
