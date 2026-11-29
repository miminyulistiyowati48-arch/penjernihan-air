import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Microscope,
  SearchCheck,
} from 'lucide-react';
import {
  RIVER_CLUES,
  RIVER_SAMPLE_TESTS,
  RiverSampleTest,
  SectionId,
} from '../data/stemContent';

interface Part1MisteriProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export const Part1Misteri: React.FC<Part1MisteriProps> = ({
  isCompleted,
  onComplete,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<RiverSampleTest['id']>('fisik');
  const [inspectedTabs, setInspectedTabs] = useState<RiverSampleTest['id'][]>([
    'fisik',
  ]);
  const [clueAnswers, setClueAnswers] = useState<
    Record<string, 'fisik' | 'kimia' | 'biologi'>
  >({});

  const currentTest =
    RIVER_SAMPLE_TESTS.find((t) => t.id === activeTab) || RIVER_SAMPLE_TESTS[0];

  const handleSelectTab = (id: RiverSampleTest['id']) => {
    setActiveTab(id);
    if (!inspectedTabs.includes(id)) {
      setInspectedTabs((prev) => [...prev, id]);
    }
  };

  const handleSelectClue = (
    clueId: string,
    category: 'fisik' | 'kimia' | 'biologi'
  ) => {
    const nextAnswers = { ...clueAnswers, [clueId]: category };
    setClueAnswers(nextAnswers);

    const allCluesCorrect = RIVER_CLUES.every(
      (c) => nextAnswers[c.id] === c.correctCategory
    );
    if (allCluesCorrect && inspectedTabs.length === 3 && !isCompleted) {
      onComplete();
    }
  };

  const allCluesCorrect = RIVER_CLUES.every(
    (c) => clueAnswers[c.id] === c.correctCategory
  );
  const allTabsInspected = inspectedTabs.length === RIVER_SAMPLE_TESTS.length;
  const readyToFinish = allCluesCorrect && allTabsInspected;

  const handleCompleteAndNext = () => {
    onComplete();
    onNavigate('bagian-2');
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      {/* Top Action Bar with Kembali ke Beranda */}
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
            Bagian 01 · Investigasi Pencemaran
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Selesai
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-500">
              Periksa 3 uji & cocokkan 3 sumber pencemar
            </span>
          )}
        </div>
      </div>

      {/* Section Title */}
      <section className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          1. Misteri Air Keruh: Mengapa Sungai Belakang Sekolah Tercemar?
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Sebelum merancang filter, ilmuwan harus mengetahui zat pencemar apa saja yang ada di dalam air. Lakukan pemeriksaan sampel air sungai pada tiga pengujian di bawah ini, lalu identifikasi sumber pencemarannya.
        </p>
      </section>

      {/* Step 1: 3 Lab Sample Tests */}
      <section aria-labelledby="uji-sampel-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              id="uji-sampel-heading"
              className="font-display text-xl font-bold text-slate-900"
            >
              Langkah A. Pemeriksaan Sampel Air Sungai
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Klik ketiga tab pengujian untuk membaca hasil laboratorium air sungai dibanding air bersih normal.
            </p>
          </div>
          <div className="text-xs font-mono font-medium text-slate-600 tabular-nums">
            Diperiksa: {inspectedTabs.length} / 3 Uji
          </div>
        </div>

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label="Jenis uji sampel air"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {RIVER_SAMPLE_TESTS.map((test) => {
            const isSelected = activeTab === test.id;
            const isSeen = inspectedTabs.includes(test.id);
            const Icon =
              test.id === 'fisik'
                ? SearchCheck
                : test.id === 'kimia'
                ? FlaskConical
                : Microscope;

            return (
              <button
                key={test.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectTab(test.id)}
                className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-sky-700' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold truncate">
                    {test.title}
                  </span>
                </div>
                {isSeen && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    aria-label="Sudah diperiksa"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Test Result Table */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {currentTest.title}
            </h3>
            <span className="text-xs text-slate-500">{currentTest.subtitle}</span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Parameter</th>
                  <th className="py-3 px-4">Sampel Sungai Sekolah</th>
                  <th className="py-3 px-4">Standar Air Bersih</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentTest.parameters.map((param) => (
                  <tr key={param.label} className="align-top">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      <div>{param.label}</div>
                      <p className="text-xs font-normal text-slate-500 mt-1 max-w-md">
                        {param.note}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs sm:text-sm font-medium text-slate-900 tabular-nums">
                      {param.riverValue}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs sm:text-sm text-slate-600 tabular-nums">
                      {param.normalValue}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {param.status === 'bahaya' ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          Tercemar Berat
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          Melebihi Batas
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <strong className="font-semibold text-slate-900">Temuan Kunci: </strong>
            {currentTest.findingSummary}
          </div>
        </div>
      </section>

      {/* Step 2: Classify Pollution Sources */}
      <section aria-labelledby="klasifikasi-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              id="klasifikasi-heading"
              className="font-display text-xl font-bold text-slate-900"
            >
              Langkah B. Detektif Sumber Pencemaran
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Cocokkan setiap bukti temuan di tepi sungai dengan jenis pencemaran yang ditimbulkannya (Fisik, Kimia, atau Biologi).
            </p>
          </div>
          <div className="text-xs font-mono font-medium text-slate-600 tabular-nums">
            Benar: {RIVER_CLUES.filter((c) => clueAnswers[c.id] === c.correctCategory).length} / {RIVER_CLUES.length}
          </div>
        </div>

        <div className="space-y-5">
          {RIVER_CLUES.map((clue, idx) => {
            const chosen = clueAnswers[clue.id];
            const isCorrect = chosen === clue.correctCategory;

            return (
              <div
                key={clue.id}
                className="rounded-lg border border-slate-200 p-5 space-y-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono font-medium text-slate-500">
                    Bukti 0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {clue.sourceName}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {clue.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {(
                    [
                      { id: 'fisik', label: 'Pencemaran Fisik' },
                      { id: 'kimia', label: 'Pencemaran Kimia' },
                      { id: 'biologi', label: 'Pencemaran Biologi' },
                    ] as const
                  ).map((opt) => {
                    const active = chosen === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectClue(clue.id, opt.id)}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                          active
                            ? opt.id === clue.correctCategory
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold'
                              : 'border-red-500 bg-red-50 text-red-800 font-semibold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    className={`rounded-lg border p-3.5 text-sm ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900'
                        : 'border-red-200 bg-red-50/60 text-red-900'
                    }`}
                  >
                    {isCorrect ? (
                      <span>
                        <strong className="font-semibold">Tepat! </strong>
                        {clue.explanation}
                      </span>
                    ) : (
                      <span>
                        <strong className="font-semibold">Kurang tepat. </strong>
                        Coba perhatikan apakah bukti ini mengubah sifat tampak (kekeruhan), zat kimia terlarut (pH/deterjen), atau populasi makhluk hidup (bakteri).
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex flex-wrap items-center gap-4">
          {!readyToFinish && !isCompleted && (
            <span className="text-xs text-slate-500">
              Periksa 3 tab uji sampel dan jawab benar 3 bukti untuk menyelesaikan Bagian 1.
            </span>
          )}
          <button
            type="button"
            disabled={!readyToFinish && !isCompleted}
            onClick={handleCompleteAndNext}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              readyToFinish || isCompleted
                ? 'bg-sky-700 text-white hover:bg-sky-800'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>
              {isCompleted
                ? 'Lanjut ke Bagian 2: Kenali Lapisan Filter'
                : 'Selesaikan & Lanjut ke Bagian 2'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
