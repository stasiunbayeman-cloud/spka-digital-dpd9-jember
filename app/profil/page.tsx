
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profil Organisasi',
  description:
    'Profil resmi Serikat Pekerja Kereta Api DPD 9 Jember. Mengenal sejarah, visi, misi, dan tujuan perjuangan SPKA.',
  alternates: {
    canonical: '/profil',
  },
};

const tujuan = [
  'Menjembatani kepentingan dan aspirasi anggota SPKA dengan manajemen perusahaan.',
  'Mewujudkan persatuan dan kesatuan anggota serta pekerja.',
  'Memperjuangkan, melindungi, dan membela hak serta kepentingan anggota beserta keluarganya.',
  'Mendukung perlindungan dan penjagaan seluruh aset perusahaan.',
  'Mengupayakan pembinaan persatuan, kesatuan, dan solidaritas anggota.',
];

const nilai = [
  {
    nomor: '01',
    judul: 'Perlindungan',
    isi: 'Memperjuangkan hak, kepentingan, dan kesejahteraan anggota.',
  },
  {
    nomor: '02',
    judul: 'Solidaritas',
    isi: 'Memperkuat persatuan, kebersamaan, dan kepedulian antaranggota.',
  },
  {
    nomor: '03',
    judul: 'Independensi',
    isi: 'Menjalankan organisasi secara mandiri, demokratis, dan bertanggung jawab.',
  },
  {
    nomor: '04',
    judul: 'Kemajuan',
    isi: 'Mendukung hubungan industrial yang harmonis dan kemajuan perusahaan.',
  },
];

export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo-spka.png"
              alt="Logo SPKA"
              className="h-12 w-16 object-contain"
            />
            <div>
              <p className="font-extrabold tracking-wide text-slate-900">
                SPKA DPD 9 JEMBER
              </p>
              <p className="text-xs tracking-wider text-slate-500">
                SERIKAT PEKERJA KERETA API
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#073653] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
              Profil Organisasi
            </p>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Mengabdi untuk Negeri,
              <span className="mt-2 block text-sky-400">
                Berjuang untuk Kesejahteraan.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 md:text-lg">
              Mengenal lebih dekat Serikat Pekerja Kereta Api dan peran
              SPKA DPD 9 Jember dalam memperjuangkan aspirasi serta
              kesejahteraan insan perkeretaapian.
            </p>

            <div className="mt-9 h-1.5 w-20 rounded-full bg-orange-500" />

            <p className="mt-6 text-sm font-semibold tracking-widest text-slate-300">
              SOLIDARITAS • INDEPENDENSI • PERJUANGAN
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl border border-sky-300/20" />
            <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-sky-800 to-slate-900 p-8 text-center shadow-2xl md:min-h-96">
              <div>
                <img
                  src="/logo-spka.png"
                  alt="Logo Serikat Pekerja Kereta Api"
                  className="mx-auto mb-7 h-36 w-48 object-contain"
                />
                <p className="text-xl font-extrabold tracking-widest">
                  SPKA DPD 9 JEMBER
                </p>
                <p className="mt-2 text-sm text-sky-200">
                  Serikat Pekerja Kereta Api
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-1.5 w-full bg-orange-500" />
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
              Mengenal Organisasi
            </p>
            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
              Tentang
              <span className="block text-sky-600">SPKA</span>
            </h2>
            <div className="mt-6 h-1 w-16 rounded-full bg-orange-500" />
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Serikat Pekerja Kereta Api (SPKA) merupakan organisasi
              yang menjadi wadah perjuangan aspirasi pegawai di
              lingkungan PT Kereta Api Indonesia (Persero).
            </p>

            <p>
              SPKA hadir sebagai organisasi yang mandiri, demokratis,
              dan bertanggung jawab dalam memperjuangkan hak,
              kepentingan, serta kesejahteraan insan perkeretaapian
              dan keluarganya, sekaligus mendukung kemajuan perusahaan.
            </p>

            <p>
              Sebagai bagian dari organisasi SPKA, DPD 9 Jember
              menjalankan peran organisasi di seluruh wilayah kerja
              Daerah Operasi 9 Jember. Dengan semangat persatuan dan
              solidaritas, SPKA DPD 9 Jember berkomitmen menjadi wadah
              aspirasi, perlindungan, dan perjuangan anggota.
            </p>
          </div>
        </div>
      </section>

      {/* SEJARAH */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
              Perjalanan Organisasi
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Jejak Langkah & Sejarah
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Menjaga semangat perjuangan di tengah dinamika
              perkembangan perkeretaapian Indonesia.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-2xl font-extrabold text-sky-600">
                SP
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Perjalanan dan Perjuangan SPKA
                </h3>
                <p className="text-sm text-slate-500">
                  Sejarah organisasi perkeretaapian
                </p>
              </div>
            </div>

            <p className="leading-8 text-slate-600">
              Perjalanan SPKA tidak terlepas dari dinamika sejarah
              perkeretaapian nasional. Seiring perubahan status
              perusahaan, mulai dari Jawatan Perkeretaapian (PJKA),
              Perusahaan Umum Kereta Api (PERUMKA), hingga menjadi
              PT Kereta Api Indonesia (Persero), SPKA terus
              beradaptasi dalam menjalankan peran dan tanggung jawabnya.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Di tengah berbagai perubahan tersebut, SPKA tetap
              berkomitmen mengawal hak dan kepentingan pekerja agar
              perlindungan serta kesejahteraan insan perkeretaapian
              tetap menjadi perhatian.
            </p>

            <div className="mt-8 rounded-xl border-l-4 border-orange-500 bg-orange-50 p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-orange-700">
                Tonggak Sejarah Perjuangan
              </p>
              <p className="mt-3 leading-8 text-slate-700">
                Salah satu catatan penting perjuangan SPKA adalah
                pengawalan terhadap hak pensiun dan kesejahteraan
                pegawai eks-Dephub. Melalui diplomasi dan solidaritas
                organisasi, perjuangan tersebut turut mendorong
                terbitnya Peraturan Pemerintah Nomor 64 Tahun 2007,
                yang menjadi landasan dalam penyesuaian hak pensiun
                dan kesejahteraan pegawai pada masa transisi perusahaan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
            Arah dan Komitmen
          </p>
          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Visi & Misi SPKA
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          <div className="rounded-2xl bg-[#073653] p-8 text-white shadow-lg md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
              Visi Organisasi
            </p>
            <h3 className="mt-7 text-2xl font-bold leading-relaxed md:text-3xl">
              Menjadikan SPKA yang kuat, independen, demokratis,
              dan bermartabat.
            </h3>
            <div className="mt-8 h-1 w-16 rounded-full bg-orange-500" />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Misi Organisasi
            </p>
            <p className="mt-7 text-lg leading-9 text-slate-700">
              Melindungi dan memperjuangkan hak serta kepentingan
              anggota beserta keluarganya, dengan meningkatkan
              hubungan industrial yang selaras, serasi, dan seimbang,
              serta mendukung kemajuan perusahaan menuju kesejahteraan
              karyawan.
            </p>
            <div className="mt-8 h-1 w-16 rounded-full bg-orange-500" />
          </div>
        </div>
      </section>

      {/* NILAI ORGANISASI */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
              Prinsip Perjuangan
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Nilai-Nilai Organisasi
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nilai.map((item) => (
              <div
                key={item.nomor}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >
                <p className="text-3xl font-extrabold text-orange-500">
                  {item.nomor}
                </p>
                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {item.judul}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.isi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TUJUAN */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
              Peran dan Tanggung Jawab
            </p>
            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
              Tujuan
              <span className="block text-sky-600">Organisasi</span>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-slate-600">
              Menjalankan peran organisasi sebagai wadah aspirasi,
              perlindungan, persatuan, dan perjuangan kepentingan
              seluruh anggota.
            </p>
          </div>

          <div className="space-y-4">
            {tujuan.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 font-bold text-sky-600">
                  {index + 1}
                </div>
                <p className="leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WILAYAH KERJA */}
      <section className="bg-[#073653] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Wilayah Organisasi
          </p>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            SPKA DPD 9 Jember
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-slate-200">
            Sebagai bagian dari organisasi SPKA, DPD 9 Jember
            menjalankan peran dan kegiatan organisasi yang mencakup
            seluruh wilayah kerja Daerah Operasi 9 Jember.
          </p>
          <div className="mx-auto mt-9 h-1.5 w-20 rounded-full bg-orange-500" />
          <p className="mt-8 text-sm font-semibold tracking-widest text-sky-200">
            SOLID DALAM KEBERSAMAAN • KUAT DALAM PERJUANGAN
          </p>
        </div>
      </section>

      {/* PENUTUP */}
      <section className="px-5 py-20 text-center lg:py-24">
        <img
          src="/logo-spka.png"
          alt="Logo SPKA"
          className="mx-auto mb-6 h-24 w-32 object-contain"
        />
        <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
          Hidup SPKA! Jaya Kereta Api!
        </h2>
        <p className="mt-4 text-slate-500">
          Mengabdi untuk Negeri, Berjuang untuk Kesejahteraan.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-sky-600 px-7 py-3 font-semibold text-white transition hover:bg-sky-700"
        >
          Kembali ke Beranda
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-5 py-7 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} SPKA DPD 9 Jember. Seluruh hak cipta dilindungi.
      </footer>
    </main>
  );
}
