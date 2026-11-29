import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  RotateCcw,
} from 'lucide-react';
import { MISSION_PARTS, PartNumber, SectionId } from '../data/stemContent';

interface HomePageProps {
  completedParts: PartNumber[];
  quizScore: number | null;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedParts,
  quizScore,
  onNavigate,
  onResetProgress,
}) => {
  const [imgError, setImgError] = useState(false);
  const completedCount = completedParts.length;
  const allCompleted = completedCount === MISSION_PARTS.length;

  const nextPart = MISSION_PARTS.find(
    (part) => !completedParts.includes(part.number)
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-12">
      {/* Hero Section: Driving STEM Problem */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>MPI STEM</span>
              <span aria-hidden="true">·</span>
              <span>IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Pencemaran Air</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
              Air Sungai di belakang Sekolah Keruh dan Berbau. Bisakah kita membuat filter Air dari bahan murah?
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Selamat datang di <strong className="font-semibold text-slate-900">Misi Air Jernih</strong>. Kamu akan berperan sebagai tim peneliti muda untuk menyelidiki penyebab pencemaran sungai sekolah, mempelajari teknologi bahan penyaring sederhana, merancang purwarupa filter beranggaran hemat, dan menguji pemahamanmu.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500">
                Progres Misi Saat Ini
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {completedCount} / {MISSION_PARTS.length} Bagian Selesai
                </span>
                {allCompleted && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Misi Tuntas
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {nextPart ? (
                <button
                  type="button"
                  onClick={() => onNavigate(nextPart.id)}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                >
                  <span>
                    {completedCount === 0
                      ? 'Mulai Bagian 1'
                      : `Lanjut Bagian ${nextPart.number}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('bagian-4')}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <span>Buka Kuis & Refleksi</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 min-h-[280px] lg:min-h-0">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_river_school_1795852818817.jpg"
              alt="Siswa SMP mengamati kondisi air sungai di belakang sekolah yang tampak cokelat keruh dan tercemar sampah"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-amber-100 p-8 text-center">
              <Droplets className="h-12 w-12 text-amber-800 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-slate-900">
                Kondisi Sungai Belakang Sekolah
              </p>
              <p className="text-sm text-slate-600 mt-1 max-w-sm">
                Air sungai tampak cokelat keruh (180 NTU) dan berbau menyengat akibat lumpur, sampah, dan limbah cucian.
              </p>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-white">
              <div>
                <p className="text-xs font-medium text-slate-200">
                  Lokasi Pengamatan · Sungai Belakang Sekolah
                </p>
                <p className="font-display text-base font-semibold mt-0.5">
                  Kekeruhan Awal 180 NTU · pH 8,4 · Bau Menyengat
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-amber-200 tabular-nums">
                Target Jernih: ≤ 5 NTU
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Progress & Parameter Strip */}
      <section aria-label="Ringkasan target misi" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Kekeruhan Awal</div>
          <div className="font-mono text-xl font-semibold text-amber-700 mt-1 tabular-nums">
            180 NTU
          </div>
          <div className="text-xs text-slate-600 mt-1">Cokelat keruh berlumpur</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Target Kejernihan</div>
          <div className="font-mono text-xl font-semibold text-sky-700 mt-1 tabular-nums">
            ≤ 5 NTU
          </div>
          <div className="text-xs text-slate-600 mt-1">Bening & tidak berbau</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Batas Anggaran</div>
          <div className="font-mono text-xl font-semibold text-slate-900 mt-1 tabular-nums">
            Rp10.000
          </div>
          <div className="text-xs text-slate-600 mt-1">Bahan alami mudah didapat</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Skor Kuis Terakhir</div>
          <div className="font-mono text-xl font-semibold text-emerald-700 mt-1 tabular-nums">
            {quizScore !== null ? `${quizScore} / 100` : 'Belum dikerjakan'}
          </div>
          <div className="text-xs text-slate-600 mt-1">Evaluasi akhir Bagian 4</div>
        </div>
      </section>

      {/* 4 Bagian Beruntun Menu */}
      <section aria-labelledby="menu-bagian-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="menu-bagian-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Alur Misi: 4 Bagian Beruntun
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti tahapan dari nomor 1 hingga 4 secara berurutan. Setiap bagian yang selesai dituntaskan akan mendapat tanda centang.
            </p>
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ulangi Progres</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MISSION_PARTS.map((part) => {
            const isDone = completedParts.includes(part.number);
            const isNext = nextPart?.number === part.number;

            return (
              <div
                key={part.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isDone
                    ? 'border-emerald-200 bg-white'
                    : isNext
                    ? 'border-sky-300 bg-white'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        Bagian 0{part.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{part.stemFocus}</span>
                    </div>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        Selesai
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
                        {isNext ? 'Berikutnya' : 'Belum selesai'}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {part.number}. {part.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {part.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {part.durationLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => onNavigate(part.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isDone
                        ? 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                        : 'bg-sky-700 text-white hover:bg-sky-800'
                    }`}
                  >
                    <span>{isDone ? 'Buka Ulang' : 'Buka Bagian'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Penutup Standar (Mission Summary / Reflection when all 4 completed) */}
      <section
        aria-label="Penutup dan kesimpulan misi"
        className={`rounded-xl border p-6 sm:p-8 ${
          allCompleted
            ? 'border-emerald-200 bg-emerald-50/50'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Award
                className={`h-4 w-4 ${
                  allCompleted ? 'text-emerald-700' : 'text-sky-700'
                }`}
                aria-hidden="true"
              />
              <span>
                {allCompleted
                  ? 'Kesimpulan Akhir Misi Air Jernih'
                  : 'Target Akhir Pembelajaran STEM'}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {allCompleted
                ? 'Selamat! Keempat Bagian Misi Air Jernih Telah Diselesaikan.'
                : 'Menjawab Tantangan Sungai Belakang Sekolah'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {allCompleted
                ? 'Kamu telah membuktikan bahwa air sungai yang keruh dan berbau dapat dijernihkan menggunakan filter bertingkat berbahan murah (kerikil, pasir kasar, pasir halus, arang aktif, dan kapas/ijuk) dengan biaya di bawah Rp10.000. Ingatlah bahwa air hasil filtrasi ini siap untuk keperluan bersih non-konsumsi, dan wajib direbus hingga mendidih sebelum diminum.'
                : 'Melalui pendekatan Sains, Teknologi, Rekayasa, dan Matematika (STEM), kamu akan membuktikan bahwa bahan sederhana di sekitar kita mampu menyaring kotoran padat dan menyerap bau air sungai secara efektif dan hemat biaya.'}
            </p>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <div className="text-xs font-medium text-slate-500">Status Misi</div>
            <div
              className={`font-display text-lg font-bold mt-0.5 ${
                allCompleted ? 'text-emerald-700' : 'text-slate-900'
              }`}
            >
              {allCompleted ? '4 / 4 Tuntas ✓' : `${completedCount} / 4 Terpenuhi`}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
