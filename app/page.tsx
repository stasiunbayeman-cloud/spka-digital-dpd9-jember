
import Link from 'next/link';
import {
  ArrowRight, Menu, TrainFront, ShieldCheck, Users,
  Newspaper, CalendarDays, Images, ChevronRight,
  MapPin, Mail, Phone, Facebook, Instagram
} from 'lucide-react';

const news = [
  {
    category: 'KEGIATAN ORGANISASI',
    title: 'Memperkuat Solidaritas dan Kebersamaan Pekerja Kereta Api',
    date: 'Informasi kegiatan',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=900&q=85',
  },
  {
    category: 'INFORMASI SPKA',
    title: 'Membangun Organisasi yang Solid, Profesional, dan Berintegritas',
    date: 'Informasi organisasi',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=85',
  },
  {
    category: 'DUNIA PERKERETAAPIAN',
    title: 'Dedikasi Pekerja dalam Mendukung Layanan Perkeretaapian',
    date: 'Informasi perkeretaapian',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#123653] text-[#e2bd68]">
              <TrainFront size={28} />
            </div>
            <div>
              <div className="text-lg font-black tracking-wide text-[#123653]">
                SPKA
              </div>
              <div className="text-[10px] font-bold tracking-[2px] text-slate-500">
                DPD 9 JEMBER
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <Link href="#beranda" className="text-[#17618a]">Beranda</Link>
            <Link href="#profil" className="hover:text-[#17618a]">Profil</Link>
            <Link href="#berita" className="hover:text-[#17618a]">Berita</Link>
            <Link href="#pengumuman" className="hover:text-[#17618a]">Pengumuman</Link>
            <Link href="#galeri" className="hover:text-[#17618a]">Galeri</Link>
            <Link href="#kontak" className="hover:text-[#17618a]">Kontak</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg bg-[#123653] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17618a] sm:inline-flex"
            >
              Login Pengurus <ArrowRight size={16} className="ml-2" />
            </Link>
            <Link href="/login" aria-label="Login pengurus" className="rounded-lg bg-[#123653] p-3 text-white sm:hidden">
              <ShieldCheck size={20} />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="beranda" className="relative isolate overflow-hidden bg-[#102d49]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081d32]/95 via-[#102d49]/80 to-[#102d49]/35" />

        <div className="mx-auto grid min-h-[590px] max-w-7xl items-center px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d7b66d]/50 bg-white/10 px-4 py-2 text-xs font-bold tracking-[2px] text-[#e6c77e]">
              <span className="h-2 w-2 rounded-full bg-[#e6c77e]" />
              SERIKAT PEKERJA KERETA API
            </div>

            <h1 className="text-4xl font-black leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Bersatu dalam
              <span className="block text-[#e3bd69]">Solidaritas.</span>
              Bergerak untuk
              <span className="block">Kesejahteraan.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Membangun organisasi yang kuat, mempererat persaudaraan,
              serta memperjuangkan martabat dan kesejahteraan pekerja
              perkeretaapian di wilayah DPD 9 Jember.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#profil"
                className="inline-flex items-center rounded-lg bg-[#d7b66d] px-6 py-4 font-bold text-[#102d49] transition hover:bg-[#edcf8b]"
              >
                Mengenal SPKA <ArrowRight size={18} className="ml-2" />
              </Link>
              <Link
                href="#berita"
                className="inline-flex items-center rounded-lg border border-white/50 px-6 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Informasi Terbaru
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <div className="max-w-xs rounded-2xl border border-white/20 bg-white/10 p-7 text-white shadow-2xl backdrop-blur-md">
              <TrainFront size={38} className="mb-5 text-[#e3bd69]" />
              <div className="text-xs font-bold tracking-[3px] text-[#e3bd69]">
                SPKA DPD 9
              </div>
              <div className="mt-3 text-2xl font-black">JEMBER</div>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                Satu organisasi, satu semangat, satu perjuangan untuk
                pekerja perkeretaapian.
              </p>
              <div className="mt-6 h-px bg-white/20" />
              <div className="mt-4 text-xs tracking-widest text-slate-300">
                SOLIDARITAS • PROFESIONALITAS • KESEJAHTERAAN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IDENTITY STRIP */}
      <section className="bg-[#d7b66d]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-3 lg:px-8">
          {[
            { icon: Users, title: 'Solidaritas', desc: 'Memperkuat persatuan anggota.' },
            { icon: ShieldCheck, title: 'Perlindungan', desc: 'Menjaga hak dan martabat pekerja.' },
            { icon: TrainFront, title: 'Perkeretaapian', desc: 'Berkontribusi untuk kemajuan bersama.' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <item.icon size={30} className="shrink-0 text-[#123653]" />
              <div>
                <div className="font-extrabold text-[#123653]">{item.title}</div>
                <div className="text-sm text-[#29465d]">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROFIL */}
      <section id="profil" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <div className="text-xs font-black tracking-[3px] text-[#b58b39]">
            MENGENAL ORGANISASI
          </div>
          <h2 className="mt-4 text-3xl font-black leading-tight text-[#123653] sm:text-4xl">
            Bersama membangun organisasi yang kuat dan bermartabat.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            SPKA DPD 9 Jember merupakan bagian dari keluarga besar Serikat
            Pekerja Kereta Api. Portal ini menjadi pusat informasi organisasi,
            publikasi kegiatan, pengumuman, dan dokumentasi bagi anggota
            serta masyarakat.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            Melalui komunikasi yang terbuka dan semangat kebersamaan,
            organisasi terus mendorong solidaritas, profesionalitas,
            serta kesejahteraan pekerja.
          </p>
          <Link href="#kontak" className="mt-8 inline-flex items-center font-bold text-[#17618a] hover:text-[#123653]">
            Hubungi organisasi <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-2xl bg-[#d7b66d]" />
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85"
            alt="Ilustrasi kegiatan dan komunikasi organisasi"
            className="relative h-[380px] w-full rounded-2xl object-cover shadow-xl"
          />
          <div className="absolute bottom-6 right-6 rounded-xl bg-[#123653] p-5 text-white shadow-xl">
            <div className="text-xs tracking-widest text-[#e3bd69]">SPKA</div>
            <div className="mt-1 text-xl font-black">DPD 9 JEMBER</div>
          </div>
        </div>
      </section>

      {/* BERITA */}
      <section id="berita" className="bg-[#f3f6f9] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="text-xs font-black tracking-[3px] text-[#b58b39]">
                KABAR ORGANISASI
              </div>
              <h2 className="mt-3 text-3xl font-black text-[#123653] sm:text-4xl">
                Berita & Informasi
              </h2>
              <p className="mt-3 text-slate-500">
                Informasi dan perkembangan seputar organisasi.
              </p>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#17618a]">
              <Newspaper size={20} /> Portal Informasi SPKA
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {news.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-black tracking-[2px] text-[#b58b39]">
                    {item.category}
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold leading-7 text-[#123653]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs text-slate-400">{item.date}</p>
                  <div className="mt-5 flex items-center text-sm font-bold text-[#17618a]">
                    Informasi <ChevronRight size={17} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Kartu di atas merupakan contoh tampilan. Ganti dengan berita dan foto resmi sebelum dipublikasikan sebagai berita organisasi.
          </p>
        </div>
      </section>

      {/* PENGUMUMAN */}
      <section id="pengumuman" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="text-xs font-black tracking-[3px] text-[#b58b39]">
            INFORMASI RESMI
          </div>
          <h2 className="mt-3 text-3xl font-black text-[#123653] sm:text-4xl">
            Pengumuman Organisasi
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Pusat informasi agenda, pemberitahuan, dan pengumuman resmi
            SPKA DPD 9 Jember.
          </p>
        </div>

        <div className="space-y-4">
          {[
            'Informasi dan agenda kegiatan organisasi',
            'Pemberitahuan rapat dan koordinasi pengurus',
            'Informasi penting bagi anggota SPKA',
          ].map((title, index) => (
            <div key={title} className="flex items-center gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-[#d7b66d]">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#edf3f7] text-[#17618a]">
                <CalendarDays size={23} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold tracking-widest text-[#b58b39]">
                  PENGUMUMAN {String(index + 1).padStart(2, '0')}
                </div>
                <div className="mt-1 font-bold text-[#123653]">{title}</div>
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
      <section id="galeri" className="bg-[#102d49] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-center gap-3 text-[#e3bd69]">
            <Images size={23} />
            <span className="text-xs font-black tracking-[3px]">DOKUMENTASI ORGANISASI</span>
          </div>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">Galeri Kegiatan</h2>
          <p className="mt-3 max-w-xl leading-7 text-slate-300">
            Dokumentasi perjalanan, kebersamaan, dan aktivitas keluarga besar SPKA DPD 9 Jember.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'photo-1474487548417-781cb71495f3',
              'photo-1500530855697-b586d89ba3ee',
              'photo-1516321318423-f06f85e504b3',
            ].map((photo, index) => (
              <div key={photo} className="overflow-hidden rounded-xl">
                <img
                  src={`https://images.unsplash.com/${photo}?w=800&q=85`}
                  alt={`Contoh visual galeri ${index + 1}`}
                  className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-400">
            Foto di atas adalah gambar ilustrasi. Nantinya gunakan dokumentasi asli kegiatan SPKA DPD 9 Jember.
          </p>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="bg-[#f3f6f9] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm md:flex md:items-center md:justify-between md:p-12">
            <div>
              <div className="text-xs font-black tracking-[3px] text-[#b58b39]">
                TERHUBUNG DENGAN KAMI
              </div>
              <h2 className="mt-3 text-3xl font-black text-[#123653]">
                SPKA DPD 9 Jember
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-500">
                Portal informasi dan komunikasi organisasi Serikat Pekerja Kereta Api DPD 9 Jember.
              </p>
            </div>
            <div className="mt-8 space-y-3 text-sm text-slate-600 md:mt-0">
              <div className="flex items-center gap-3"><MapPin size={18} className="text-[#b58b39]" /> Wilayah Daop 9 Jember</div>
              <div className="flex items-center gap-3"><Mail size={18} className="text-[#b58b39]" /> Kontak resmi organisasi</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#091f34] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-3">
            <TrainFront size={30} className="text-[#e3bd69]" />
            <div>
              <div className="font-black tracking-wider">SPKA DPD 9 JEMBER</div>
              <div className="text-xs text-slate-400">Solidaritas • Profesionalitas • Kesejahteraan</div>
            </div>
          </div>
          <div className="text-xs text-slate-400">
            © {new Date().getFullYear()} SPKA DPD 9 Jember. Seluruh hak cipta dilindungi.
          </div>
          <Link href="/login" className="text-sm font-bold text-[#e3bd69] hover:text-white">
            Login Pengurus <ArrowRight className="ml-1 inline" size={16} />
          </Link>
        </div>
      </footer>
    </main>
  );
}
