import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Droplets,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  evaluateFilterDesign,
  FILTER_MATERIALS,
  LayerSlotValue,
  MAX_BUDGET_RP,
  MaterialId,
  SectionId,
} from '../data/stemContent';

interface Part3RancangProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

const INITIAL_SLOTS: LayerSlotValue[] = [
  'kerikil',
  null,
  null,
  null,
  null,
];

export const Part3Rancang: React.FC<Part3RancangProps> = ({
  isCompleted,
  onComplete,
  onNavigate,
}) => {
  const [slots, setSlots] = useState<LayerSlotValue[]>(INITIAL_SLOTS);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasTested, setHasTested] = useState(false);
  const [simProgress, setSimProgress] = useState(0); // 0 to 100

  const evaluation = evaluateFilterDesign(slots);

  useEffect(() => {
    if (!isSimulating) return;
    setSimProgress(0);

    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setSimProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsSimulating(false);
        setHasTested(true);
        if (evaluation.passed && !isCompleted) {
          onComplete();
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isSimulating, evaluation.passed, isCompleted, onComplete]);

  const handleChangeSlot = (index: number, value: string) => {
    const next = [...slots];
    next[index] = value === '' ? null : (value as MaterialId);
    setSlots(next);
    setHasTested(false);
    setSimProgress(0);
  };

  const handleMoveSlot = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= slots.length) return;
    const next = [...slots];
    const temp = next[index];
    next[index] = next[target];
    next[target] = temp;
    setSlots(next);
    setHasTested(false);
    setSimProgress(0);
  };

  const handleReset = () => {
    setSlots([null, null, null, null, null]);
    setIsSimulating(false);
    setHasTested(false);
    setSimProgress(0);
  };

  const handleRunTest = () => {
    setHasTested(false);
    setIsSimulating(true);
  };

  const handleCompleteAndNext = () => {
    onComplete();
    onNavigate('bagian-4');
  };

  const filledCount = slots.filter(Boolean).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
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
            Bagian 03 · Laboratorium Virtual Rekayasa Filter
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Selesai
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-500">
              Target: Kekeruhan ≤ 5 NTU · Tidak Berbau · ≤ Rp10.000
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <section className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          3. Rancang Filtermu: Susun Bahan Murah &amp; Uji Aliran Air
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Rancang susunan filter dari <strong className="font-semibold text-slate-900">Lapisan 1 (paling atas, tempat air sungai masuk)</strong> hingga <strong className="font-semibold text-slate-900">Lapisan 5 (paling bawah)</strong> dengan anggaran maksimal <span className="font-mono font-semibold text-slate-900">Rp10.000</span>, lalu klik tombol uji untuk melihat hasil penyaringannya.
        </p>
      </section>

      {/* Two-Zone Lab Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Layer Configurator */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Susunan Lapisan Botol
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Lapisan 1 di atas menerima air keruh pertama kali
              </p>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500">Total Biaya Bahan</div>
              <div
                className={`font-mono text-base font-bold tabular-nums ${
                  evaluation.withinBudget ? 'text-slate-900' : 'text-red-700'
                }`}
              >
                Rp{evaluation.totalCostRp.toLocaleString('id-ID')} / Rp
                {MAX_BUDGET_RP.toLocaleString('id-ID')}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {slots.map((slotId, index) => {
              const mat = slotId
                ? FILTER_MATERIALS.find((m) => m.id === slotId)
                : null;
              const isCloggedHere =
                hasTested && evaluation.cloggedAtSlotIndex === index;

              return (
                <div
                  key={index}
                  className={`rounded-lg border p-3.5 transition-colors ${
                    isCloggedHere
                      ? 'border-red-400 bg-red-50/50'
                      : mat
                      ? 'border-slate-200 bg-slate-50/60'
                      : 'border-dashed border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="font-mono text-xs font-semibold text-slate-500 shrink-0 w-16">
                        Lapis {index + 1}
                        {index === 0 ? ' (Atas)' : index === 4 ? ' (Bawah)' : ''}
                      </span>

                      <select
                        aria-label={`Pilih bahan untuk Lapisan ${index + 1}`}
                        value={slotId || ''}
                        disabled={isSimulating}
                        onChange={(e) => handleChangeSlot(index, e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                      >
                        <option value="">-- Kosong / Tidak diisi --</option>
                        {FILTER_MATERIALS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} (Rp{item.priceRp.toLocaleString('id-ID')})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 justify-end">
                      <button
                        type="button"
                        disabled={index === 0 || isSimulating}
                        onClick={() => handleMoveSlot(index, -1)}
                        aria-label={`Naikkan Lapisan ${index + 1}`}
                        className="rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={index === slots.length - 1 || isSimulating}
                        onClick={() => handleMoveSlot(index, 1)}
                        aria-label={`Turunkan Lapisan ${index + 1}`}
                        className="rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={!slotId || isSimulating}
                        onClick={() => handleChangeSlot(index, '')}
                        aria-label={`Kosongkan Lapisan ${index + 1}`}
                        className="rounded-md border border-slate-200 bg-white p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {mat && (
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pl-0 sm:pl-19">
                      <span>{mat.poreSizeLabel}</span>
                      <span className="font-mono tabular-nums">
                        Rp{mat.priceRp.toLocaleString('id-ID')}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={isSimulating}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Kosongkan Semua</span>
            </button>

            <button
              type="button"
              disabled={isSimulating || filledCount === 0}
              onClick={handleRunTest}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:bg-slate-300 disabled:text-slate-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                {isSimulating ? 'Mengalirkan Air...' : 'Uji Alirkan Air Keruh'}
              </span>
            </button>
          </div>
        </div>

        {/* Right Zone: Visual Bottle Simulator & Results */}
        <div className="lg:col-span-6 space-y-6">
          {/* Simulator Stage */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Simulasi Penjernihan Air
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {isSimulating
                  ? `Menyaring ${simProgress}%`
                  : hasTested
                  ? evaluation.passed
                    ? 'Uji Berhasil ✓'
                    : 'Perlu Perbaikan'
                  : 'Siap Diuji'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* SVG Virtual Bottle & Beaker */}
              <div className="sm:col-span-6 flex justify-center">
                <svg
                  viewBox="0 0 260 400"
                  className="w-full max-w-[230px] h-auto select-none"
                  role="img"
                  aria-label="Simulasi botol penyaring air rancanganmu dan gelas penampung di bawahnya"
                >
                  {/* Air sungai keruh di atas */}
                  <rect
                    x="55"
                    y="16"
                    width="150"
                    height={isSimulating ? Math.max(12, 36 - simProgress * 0.24) : 34}
                    rx="4"
                    fill="#856B47"
                    opacity="0.9"
                  />
                  <text
                    x="130"
                    y="36"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Air Sungai (180 NTU)
                  </text>

                  {/* Outline Botol */}
                  <path
                    d="M50 12 L210 12 L210 250 Q210 268 170 282 L146 294 L146 308 L114 308 L114 294 L90 282 Q50 268 50 250 Z"
                    fill="#F8FAFC"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                  />

                  {/* 5 Slot Layers */}
                  {slots.map((slotId, idx) => {
                    const y = 56 + idx * 38;
                    const mat = slotId
                      ? FILTER_MATERIALS.find((m) => m.id === slotId)
                      : null;

                    return (
                      <g key={idx}>
                        <rect
                          x="56"
                          y={y}
                          width="148"
                          height="35"
                          rx="3"
                          fill={mat ? mat.colorHex : '#F1F5F9'}
                          stroke={mat ? '#FFFFFF' : '#CBD5E1'}
                          strokeDasharray={mat ? undefined : '4 3'}
                          strokeWidth="1.5"
                        />
                        <text
                          x="130"
                          y={y + 21}
                          textAnchor="middle"
                          fill={
                            mat
                              ? mat.id === 'kapas-ijuk' || mat.id === 'pasir-halus'
                                ? '#0F172A'
                                : '#FFFFFF'
                              : '#64748B'
                          }
                          fontSize="11"
                          fontWeight="600"
                        >
                          {mat ? `${idx + 1}. ${mat.shortName}` : `Lapis ${idx + 1}: Kosong`}
                        </text>
                      </g>
                    );
                  })}

                  {/* Animated water progress bar inside bottle during simulation */}
                  {isSimulating && (
                    <rect
                      x="56"
                      y="56"
                      width="148"
                      height={Math.round((simProgress / 100) * 190)}
                      fill="#0EA5E9"
                      opacity="0.22"
                    />
                  )}

                  {/* Drip animation when flowing */}
                  {(isSimulating || (hasTested && evaluation.flowStatus !== 'Tersumbat')) && (
                    <circle
                      cx="130"
                      cy={isSimulating ? 314 + (simProgress % 25) : 320}
                      r="4"
                      fill={hasTested ? evaluation.waterColorHex : '#38BDF8'}
                      stroke="#0284C7"
                      strokeWidth="1"
                    />
                  )}

                  {/* Gelas Penampung (Beaker) */}
                  <path
                    d="M78 332 L78 386 Q78 392 84 392 L176 392 Q182 392 182 386 L182 332"
                    fill="#FFFFFF"
                    stroke="#64748B"
                    strokeWidth="2.5"
                  />
                  {/* Air hasil di dalam gelas */}
                  {(isSimulating || hasTested) &&
                    evaluation.flowStatus !== 'Tersumbat' && (
                      <rect
                        x="81"
                        y={
                          isSimulating
                            ? 389 - Math.round((simProgress / 100) * 40)
                            : 348
                        }
                        width="98"
                        height={
                          isSimulating
                            ? Math.round((simProgress / 100) * 40)
                            : 41
                        }
                        rx="2"
                        fill={hasTested ? evaluation.waterColorHex : '#BAE6FD'}
                      />
                    )}
                  <text
                    x="130"
                    y="376"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {evaluation.flowStatus === 'Tersumbat' && hasTested
                      ? 'Air Tersumbat'
                      : hasTested
                      ? `${evaluation.turbidityNTU} NTU`
                      : 'Gelas Penampung'}
                  </text>
                </svg>
              </div>

              {/* Output Metrics */}
              <div className="sm:col-span-6 space-y-3">
                <div className="rounded-lg border border-slate-200 p-3.5">
                  <div className="text-xs text-slate-500">Kekeruhan Hasil</div>
                  <div className="font-mono text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                    {hasTested ? `${evaluation.turbidityNTU} NTU` : '—'}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {hasTested ? evaluation.waterLabel : 'Target air bersih: ≤ 5 NTU'}
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 p-3.5">
                  <div className="text-xs text-slate-500">Bau &amp; pH Air</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {hasTested
                      ? `${evaluation.odorResult} · pH ${evaluation.phEstimate}`
                      : '—'}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Target: Tidak Berbau · pH 6,5–8,0
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 p-3.5">
                  <div className="text-xs text-slate-500">Kecepatan Aliran</div>
                  <div
                    className={`text-sm font-bold mt-0.5 ${
                      hasTested
                        ? evaluation.flowStatus === 'Tersumbat'
                          ? 'text-red-700'
                          : evaluation.flowStatus === 'Lambat'
                          ? 'text-amber-700'
                          : 'text-emerald-700'
                        : 'text-slate-900'
                    }`}
                  >
                    {hasTested ? evaluation.flowStatus : '—'}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Bergantung pada urutan ukuran pori
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Feedback Panel */}
          {hasTested && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Evaluasi Purwarupa Filter
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    evaluation.passed ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {evaluation.passed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Memenuhi Target STEM
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      Perlu Penyempurnaan
                    </>
                  )}
                </span>
              </div>

              <div className="space-y-3">
                {evaluation.feedbackItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg border p-3.5 text-sm ${
                      item.type === 'sukses'
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                        : item.type === 'peringatan'
                        ? 'border-amber-200 bg-amber-50/60 text-amber-950'
                        : 'border-red-200 bg-red-50/60 text-red-950'
                    }`}
                  >
                    <div className="font-semibold">{item.title}</div>
                    <p className="text-xs sm:text-sm mt-1 opacity-90">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!hasTested && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-start gap-3 text-sm text-slate-600">
              <Droplets className="h-5 w-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Susun bahan pada panel di sebelah kiri (urutkan dari ukuran pori paling besar di atas ke paling kecil di bawah, lengkapi arang aktif untuk menghilangkan bau, serta kapas/ijuk di paling bawah), lalu tekan <strong className="font-semibold text-slate-900">Uji Alirkan Air Keruh</strong>.
              </p>
            </div>
          )}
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
          {!isCompleted && (
            <span className="text-xs text-slate-500">
              Rancang filter yang jernih (≤ 5 NTU), tidak berbau, dan ≤ Rp10.000 untuk menyelesaikan Bagian 3.
            </span>
          )}
          <button
            type="button"
            disabled={!isCompleted && !(hasTested && evaluation.passed)}
            onClick={handleCompleteAndNext}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              isCompleted || (hasTested && evaluation.passed)
                ? 'bg-sky-700 text-white hover:bg-sky-800'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>
              {isCompleted
                ? 'Lanjut ke Bagian 4: Kuis Air Jernih'
                : 'Selesaikan & Lanjut ke Bagian 4'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
