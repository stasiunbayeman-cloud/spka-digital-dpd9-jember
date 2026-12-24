
"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  CalendarCheck2,
  CalendarClock,
  Sparkles,
} from "lucide-react";

type Agenda = {
  id: string;
  judul: string;
  deskripsi: string | null;
  kategori: string;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  lokasi: string | null;
};

const TIME_ZONE = "Asia/Jakarta";

function dateKey(value: string | Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value)) + " WIB";
}

function categoryColor(category: string) {
  const value = category.toLowerCase();

  if (value.includes("rapat")) {
    return "bg-violet-50 text-violet-700 border-violet-100";
  }

  if (value.includes("sosial")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-100";
  }

  if (value.includes("pendidikan") || value.includes("pelatihan")) {
    return "bg-amber-50 text-amber-700 border-amber-100";
  }

  return "bg-sky-50 text-sky-700 border-sky-100";
}

export default function AgendaCalendar({
  agendas,
}: {
  agendas: Agenda[];
}) {
  const today = dateKey(new Date());
  const todayDate = new Date(`${today}T12:00:00`);

  const [month, setMonth] = useState(
    new Date(todayDate.getFullYear(), todayDate.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(today);

  const monthLabel = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(month);

  const agendaByDate = useMemo(() => {
    const result: Record<string, Agenda[]> = {};

    agendas.forEach((agenda) => {
      const start = dateKey(agenda.tanggal_mulai);
      const end = agenda.tanggal_selesai
        ? dateKey(agenda.tanggal_selesai)
        : start;

      const cursor = new Date(`${start}T12:00:00`);
      const last = new Date(`${end}T12:00:00`);

      while (cursor <= last) {
        const key = dateKey(cursor);

        if (!result[key]) result[key] = [];
        result[key].push(agenda);

        cursor.setDate(cursor.getDate() + 1);
      }
    });

    return result;
  }, [agendas]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(
      month.getFullYear(),
      month.getMonth(),
      1
    );

    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const start = new Date(
      month.getFullYear(),
      month.getMonth(),
      1 - mondayOffset
    );

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);

      return {
        date,
        key: dateKey(date),
        currentMonth: date.getMonth() === month.getMonth(),
      };
    });
  }, [month]);

  const selectedAgendas = agendaByDate[selectedDate] || [];

  const monthAgendas = agendas.filter((agenda) => {
    const key = dateKey(agenda.tanggal_mulai);
    return key.startsWith(
      `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`
    );
  });

  const upcomingAgendas = agendas
    .filter((agenda) => dateKey(agenda.tanggal_mulai) >= today)
    .sort(
      (a, b) =>
        new Date(a.tanggal_mulai).getTime() -
        new Date(b.tanggal_mulai).getTime()
    )
    .slice(0, 4);

  const todayCount = agendaByDate[today]?.length || 0;

  function changeMonth(direction: number) {
    setMonth(
      (current) =>
        new Date(
          current.getFullYear(),
          current.getMonth() + direction,
          1
        )
    );
  }

  return (
    <div className="space-y-6">

      {/* HERO */}
    <section
  className="relative isolate overflow-hidden rounded-3xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] sm:p-8"
  style={{
    background: "linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)",
  }}
>
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-300/10 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-sky-200 sm:text-xs">
            <Sparkles size={15} />
            SPKA DIGITAL • DPD 9 JEMBER
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight sm:text-4xl">
                Agenda Kegiatan
              </h1>
              <p className="mt-2 max-w-lg text-xs leading-6 text-blue-100 sm:text-sm">
                Pantau jadwal, kegiatan, dan agenda organisasi
                dalam satu kalender terpadu.
              </p>
              
<div className="mt-5 border-t border-white/20 pt-4">
  <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 shadow-sm backdrop-blur-sm">
    <CalendarDays
      size={18}
      className="shrink-0 text-[#FFD08A]"
    />
    <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
      Informasi agenda resmi anggota SPKA
    </span>
  </div>
</div>

            </div>

            <div className="hidden rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:block">
              <CalendarDays size={38} />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-4">
            {[
              {
                label: "Agenda Bulan Ini",
                value: monthAgendas.length,
                icon: CalendarDays,
              },
              {
                label: "Akan Datang",
                value: upcomingAgendas.length,
                icon: CalendarClock,
              },
              {
                label: "Agenda Hari Ini",
                value: todayCount,
                icon: CalendarCheck2,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:p-4"
              >
                <item.icon size={17} className="text-sky-200" />
                <div className="mt-2 text-2xl font-black sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-[9px] leading-4 text-blue-100 sm:text-xs">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KALENDER */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(11,41,72,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-6">
          <div>
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#008FC5]">
              ORGANIZATION SCHEDULE
            </div>
            <h2 className="mt-1 text-lg font-extrabold capitalize text-[#0B2948] sm:text-2xl">
              {monthLabel}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                changeMonth(-1);
              }}
              aria-label="Bulan sebelumnya"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#008FC5] active:scale-95"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => {
                setMonth(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
                setSelectedDate(today);
              }}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-[#0B2948] transition hover:bg-sky-50"
            >
              Hari Ini
            </button>

            <button
              type="button"
              onClick={() => {
                changeMonth(1);
              }}
              aria-label="Bulan berikutnya"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#008FC5] active:scale-95"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-6">
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(
              (day) => (
                <div
                  key={day}
                  className="py-2 text-center text-[9px] font-extrabold tracking-wider text-slate-400 sm:text-xs"
                >
                  {day}
                </div>
              )
            )}

            {calendarDays.map(({ date, key, currentMonth }) => {
              const hasAgenda = !!agendaByDate[key]?.length;
              const isSelected = selectedDate === key;
              const isToday = today === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(key)}
                  className={`group relative flex min-h-[54px] flex-col items-center justify-center rounded-xl border transition-all duration-200 active:scale-95 sm:min-h-[76px] sm:rounded-2xl ${
                    isSelected
                      ? "border-[#008FC5] bg-[#008FC5] text-white shadow-lg shadow-sky-200"
                      : isToday
                      ? "border-sky-200 bg-sky-50 text-[#008FC5]"
                      : currentMonth
                      ? "border-transparent bg-slate-50 text-slate-700 hover:border-sky-200 hover:bg-sky-50"
                      : "border-transparent bg-white text-slate-300"
                  }`}
                >
                  <span className={`text-xs font-bold sm:text-sm ${
                    isSelected ? "text-white" : ""
                  }`}>
                    {date.getDate()}
                  </span>

                  {hasAgenda && (
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-white" : "bg-[#F58634]"
                      }`}
                    />
                  )}

                  {isToday && !isSelected && (
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#008FC5]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#F58634]" />
              Ada kegiatan
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#008FC5]" />
              Hari ini
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              Tanggal lainnya
            </div>
          </div>
        </div>
      </section>

      {/* DETAIL TANGGAL */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_35px_rgba(11,41,72,0.05)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#008FC5]">
              SELECTED DATE
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-[#0B2948] sm:text-xl">
              {formatDate(`${selectedDate}T12:00:00+07:00`)}
            </h2>
          </div>
          <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
            <CalendarDays size={22} />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {selectedAgendas.length > 0 ? (
            selectedAgendas.map((agenda) => (
              <article
                key={agenda.id}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition duration-300 hover:border-sky-200 hover:bg-white hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-bold ${categoryColor(agenda.kategori)}`}>
                    {agenda.kategori}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                    <Clock3 size={13} />
                    {formatTime(agenda.tanggal_mulai)}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-[#0B2948]">
                  {agenda.judul}
                </h3>

                {agenda.deskripsi && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-500">
                    {agenda.deskripsi}
                  </p>
                )}

                {agenda.lokasi && (
                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-500">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-[#F58634]" />
                    {agenda.lokasi}
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-9 text-center">
              <CalendarDays className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 text-sm font-bold text-slate-600">
                Belum ada agenda pada tanggal ini
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Pilih tanggal lain yang memiliki penanda kegiatan.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AGENDA MENDATANG */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_35px_rgba(11,41,72,0.05)] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#008FC5]">
              UPCOMING EVENTS
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-[#0B2948] sm:text-xl">
              Agenda Mendatang
            </h2>
          </div>
          <CalendarClock className="text-[#008FC5]" size={24} />
        </div>

        <div className="mt-5 space-y-3">
          {upcomingAgendas.length > 0 ? (
            upcomingAgendas.map((agenda) => (
              <button
                key={agenda.id}
                type="button"
                onClick={() => {
                  setSelectedDate(dateKey(agenda.tanggal_mulai));
                  setMonth(
                    new Date(
                      new Date(agenda.tanggal_mulai).toLocaleString("en-US", {
                        timeZone: TIME_ZONE,
                      })
                    )
                  );
                }}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50/50 hover:shadow-sm sm:gap-4 sm:p-4"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0B2948] text-white">
                  <span className="text-xl font-black leading-none">
                    {new Intl.DateTimeFormat("id-ID", {
                      timeZone: TIME_ZONE,
                      day: "2-digit",
                    }).format(new Date(agenda.tanggal_mulai))}
                  </span>
                  <span className="mt-1 text-[9px] font-bold uppercase text-sky-200">
                    {new Intl.DateTimeFormat("id-ID", {
                      timeZone: TIME_ZONE,
                      month: "short",
                    }).format(new Date(agenda.tanggal_mulai))}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-bold ${categoryColor(agenda.kategori)}`}>
                    {agenda.kategori}
                  </span>
                  <h3 className="mt-1 truncate text-sm font-extrabold text-[#0B2948]">
                    {agenda.judul}
                  </h3>
                  <p className="mt-1 truncate text-[10px] text-slate-400">
                    {formatTime(agenda.tanggal_mulai)}
                    {agenda.lokasi ? ` • ${agenda.lokasi}` : ""}
                  </p>
                </div>

                <ChevronRight size={18} className="shrink-0 text-slate-300" />
              </button>
            ))
          ) : (
            <div className="rounded-2xl bg-slate-50 p-6 text-center">
              <p className="text-sm font-semibold text-slate-500">
                Belum ada agenda mendatang.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Informasi kegiatan akan tampil di sini setelah diterbitkan.
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="pb-2 text-center text-[10px] text-slate-400">
        SPKA DIGITAL • DPD 9 JEMBER
      </p>
    </div>
  );
}
