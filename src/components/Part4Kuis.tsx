import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SectionId } from '../data/stemContent';

interface Part4KuisProps {
  isCompleted: boolean;
  savedScore: number | null;
  onComplete: (scorePercent: number) => void;
  onNavigate: (section: SectionId) => void;
}

export const Part4Kuis: React.FC<Part4KuisProps> = ({
  isCompleted,
  savedScore,
  onComplete,
  onNavigate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>(
    {}
  );
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const isAnswered = selectedOption !== undefined;
  const isCurrentCorrect = selectedOption === currentQuestion.correctIndex;

  const totalAnswered = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const computedScore = Math.round(
    (correctCount / QUIZ_QUESTIONS.length) * 100
  );

  const handleSelectOption = (optIndex: number) => {
    if (isAnswered) return; // Lock once answered for clear learning feedback
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIndex,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const finalCorrect = QUIZ_QUESTIONS.filter(
        (q) => selectedAnswers[q.id] === q.correctIndex
      ).length;
      const finalScore = Math.round(
        (finalCorrect / QUIZ_QUESTIONS.length) * 100
      );
      onComplete(finalScore);
      setShowSummary(true);
    }
  };

  const handleRestartQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-500">
            Bagian 04 · Evaluasi Pemahaman STEM
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Selesai {savedScore !== null ? `(Skor ${savedScore})` : ''}
            </span>
          ) : (
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
              {totalAnswered} / {QUIZ_QUESTIONS.length} Terjawab
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <section className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          4. Kuis Air Jernih: Uji Pemahaman Pencemaran &amp; Filtrasi Air
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Jawab 8 soal pilihan ganda berikut untuk mengukur pemahamanmu mengenai indikator pencemaran air, bahan penyaring sederhana, serta analisis rancangan filter.
        </p>
      </section>

      {!showSummary ? (
        /* Active Question Card */
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-mono font-semibold text-sky-700 tabular-nums">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.topic}</span>
            </div>

            {/* Step indicators */}
            <div className="flex items-center gap-1.5" aria-label="Progres soal">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const ans = selectedAnswers[q.id];
                const answeredCorrectly = ans === q.correctIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Buka soal nomor ${idx + 1}`}
                    className={`h-2.5 w-6 rounded-sm transition-colors ${
                      idx === currentIndex
                        ? 'bg-sky-700'
                        : ans === undefined
                        ? 'bg-slate-200 hover:bg-slate-300'
                        : answeredCorrectly
                        ? 'bg-emerald-500'
                        : 'bg-red-400'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((optText, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrectOpt = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
              if (isAnswered) {
                if (isCorrectOpt) {
                  buttonStyle =
                    'border-emerald-600 bg-emerald-50/80 text-emerald-950 font-medium';
                } else if (isChosen && !isCorrectOpt) {
                  buttonStyle =
                    'border-red-500 bg-red-50/80 text-red-950 font-medium';
                } else {
                  buttonStyle = 'border-slate-200 bg-slate-50 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full flex items-start justify-between gap-4 rounded-lg border p-4 text-left text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${buttonStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold mt-0.5 shrink-0 text-slate-500">
                      {optionLetters[idx]}.
                    </span>
                    <span>{optText}</span>
                  </div>

                  {isAnswered && isCorrectOpt && (
                    <CheckCircle2
                      className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  {isAnswered && isChosen && !isCorrectOpt && (
                    <XCircle
                      className="h-5 w-5 text-red-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Explanation */}
          {isAnswered && (
            <div
              className={`rounded-lg border p-4 text-sm space-y-1 ${
                isCurrentCorrect
                  ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                  : 'border-amber-200 bg-amber-50/60 text-amber-950'
              }`}
            >
              <div className="font-semibold">
                {isCurrentCorrect
                  ? 'Jawaban Benar!'
                  : `Kurang Tepat (Jawaban benar: ${optionLetters[currentQuestion.correctIndex]})`}
              </div>
              <p className="leading-relaxed opacity-95">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Soal Sebelumnya
            </button>

            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleNextQuestion}
              className="rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
            >
              {currentIndex < QUIZ_QUESTIONS.length - 1
                ? 'Lanjut ke Soal Berikutnya'
                : 'Lihat Hasil & Penutup Misi'}
            </button>
          </div>
        </section>
      ) : (
        /* Final Score & Penutup Standar */
        <section className="space-y-6">
          <div className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Evaluasi Kuis Selesai</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Skor Akhir: {computedScore} / 100
                </h2>
                <p className="text-sm text-slate-600">
                  Kamu menjawab benar{' '}
                  <strong className="font-semibold text-slate-900 tabular-nums">
                    {correctCount} dari {QUIZ_QUESTIONS.length} soal
                  </strong>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Ulangi Kuis</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-800"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Kembali ke Beranda</span>
                </button>
              </div>
            </div>

            {/* Penutup Standar: Refleksi STEM Terpadu */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Penutup &amp; Rangkuman Misi Air Jernih (STEM)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="font-semibold text-slate-900">
                    Sains (IPA)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Pencemaran air diidentifikasi dari indikator fisik (kekeruhan, warna, bau), kimia (pH, oksigen terlarut, fosfat deterjen), dan biologi (bakteri &amp; bioindikator).
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="font-semibold text-slate-900">
                    Teknologi
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Media penyaring alami bekerja memisahkan partikel padat berdasarkan ukuran pori (filtrasi mekanis) serta mengikat molekul bau melalui mikropori karbon (adsorpsi).
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="font-semibold text-slate-900">
                    Rekayasa (Engineering)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Susunan bertingkat dari atas ke bawah (Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif → Kapas/Ijuk) mencegah penyumbatan sekaligus menahan serbuk arang.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="font-semibold text-slate-900">
                    Matematika &amp; Keselamatan
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Purwarupa filter sederhana dapat dibuat hemat (Rp8.000 ≤ Rp10.000) dan menurunkan kekeruhan dari 180 NTU menjadi ≤ 5 NTU. Catatan penting: air hasil saringan wajib direbus hingga mendidih sebelum diminum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Persistent Kembali ke Beranda button at bottom when inside quiz */}
      {!showSummary && (
        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      )}
    </main>
  );
};
