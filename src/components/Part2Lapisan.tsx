import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  FILTER_MATERIALS,
  FilterMaterial,
  MaterialId,
  PARTICLE_TESTS,
  ParticleTestType,
  SectionId,
} from '../data/stemContent';

interface Part2LapisanProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export const Part2Lapisan: React.FC<Part2LapisanProps> = ({
  isCompleted,
  onComplete,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<MaterialId>('kerikil');
  const [exploredIds, setExploredIds] = useState<MaterialId[]>(['kerikil']);
  const [activeParticle, setActiveParticle] = useState<ParticleTestType>('kasar');
  const [checkAnswer1, setCheckAnswer1] = useState<string | null>(null);
  const [checkAnswer2, setCheckAnswer2] = useState<string | null>(null);

  const selectedMaterial: FilterMaterial =
    FILTER_MATERIALS.find((m) => m.id === selectedId) || FILTER_MATERIALS[0];

  const currentParticleInfo =
    PARTICLE_TESTS.find((p) => p.id === activeParticle) || PARTICLE_TESTS[0];

  const handleSelectMaterial = (id: MaterialId) => {
    setSelectedId(id);
    if (!exploredIds.includes(id)) {
      setExploredIds((prev) => [...prev, id]);
    }
  };

  const check1Correct = checkAnswer1 === 'arang-aktif';
  const check2Correct = checkAnswer2 === 'kerikil';
  const allChecksPassed = check1Correct && check2Correct;

  const handleCheck = (q: 1 | 2, val: string) => {
    if (q === 1) {
      setCheckAnswer1(val);
      if (val === 'arang-aktif' && check2Correct && !isCompleted) {
        onComplete();
      }
    } else {
      setCheckAnswer2(val);
      if (val === 'kerikil' && check1Correct && !isCompleted) {
        onComplete();
      }
    }
  };

  const handleCompleteAndNext = () => {
    onComplete();
    onNavigate('bagian-3');
  };

  // Visual helper for SVG bottle cross section
  const layerVisualProps: Record<
    MaterialId,
    { y: number; height: number; fill: string; textFill: string }
  > = {
    kerikil: { y: 74, height: 46, fill: '#94A3B8', textFill: '#0F172A' },
    'pasir-kasar': { y: 122, height: 46, fill: '#D97706', textFill: '#FFFFFF' },
    'pasir-halus': { y: 170, height: 46, fill: '#FBBF24', textFill: '#0F172A' },
    'arang-aktif': { y: 218, height: 46, fill: '#1E293B', textFill: '#FFFFFF' },
    'kapas-ijuk': { y: 266, height: 42, fill: '#E2E8F0', textFill: '#0F172A' },
  };

  const stoppedLayerIndex = FILTER_MATERIALS.findIndex(
    (m) => m.id === currentParticleInfo.stoppedBy
  );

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
            Bagian 02 · Struktur & Fungsi Bahan Filter
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Selesai
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-500">
              Eksplorasi lapisan & jawab cek pemahaman
            </span>
          )}
        </div>
      </div>

      {/* Intro */}
      <section className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          2. Kenali Lapisan Filter: Bagaimana Bahan Murah Menyaring Air?
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Filter air sederhana bekerja dengan prinsip <strong className="font-semibold text-slate-900">penyaringan bertingkat</strong> (ukuran pori mengecil dari atas ke bawah) dan <strong className="font-semibold text-slate-900">adsorpsi</strong> oleh karbon aktif. Klik setiap lapisan pada diagram botol di sebelah kiri untuk mempelajari fungsinya.
        </p>
      </section>

      {/* Main Two-Zone Interactive Sandbox */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Cross-Section Bottle Diagram */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Penampang Botol Filter 1,5 L
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {exploredIds.length} / 5 Dipelajari
            </span>
          </div>

          <div className="flex justify-center">
            <svg
              viewBox="0 0 320 410"
              className="w-full max-w-[300px] h-auto select-none"
              role="img"
              aria-label="Diagram interaktif penampang 5 lapisan filter air di dalam botol plastik terbalik"
            >
              {/* Air keruh masuk di atas */}
              <rect x="75" y="24" width="170" height="44" rx="6" fill="#926C44" opacity="0.85" />
              <text x="160" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                Air Sungai Keruh Masuk
              </text>
              <text x="160" y="60" textAnchor="middle" fill="#FEF3C7" fontSize="10">
                (180 NTU · Berbau)
              </text>

              {/* Kerangka botol terbalik */}
              <path
                d="M70 18 L250 18 L250 296 Q250 318 205 338 L178 352 L178 368 L142 368 L142 352 L115 338 Q70 318 70 296 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="3"
              />

              {/* 5 Interactive Layers */}
              {FILTER_MATERIALS.map((mat, index) => {
                const box = layerVisualProps[mat.id];
                const isSelected = selectedId === mat.id;
                const isStopTarget = currentParticleInfo.stoppedBy === mat.id;

                return (
                  <g
                    key={mat.id}
                    onClick={() => handleSelectMaterial(mat.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih lapisan ${index + 1}: ${mat.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectMaterial(mat.id);
                      }
                    }}
                  >
                    <rect
                      x="75"
                      y={box.y}
                      width="170"
                      height={box.height}
                      rx="4"
                      fill={box.fill}
                      stroke={isSelected ? '#0284C7' : isStopTarget ? '#059669' : '#FFFFFF'}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />
                    <text
                      x="160"
                      y={box.y + 20}
                      textAnchor="middle"
                      fill={box.textFill}
                      fontSize="12"
                      fontWeight="700"
                    >
                      {index + 1}. {mat.shortName}
                    </text>
                    <text
                      x="160"
                      y={box.y + 35}
                      textAnchor="middle"
                      fill={box.textFill}
                      fontSize="10"
                      opacity="0.9"
                    >
                      {mat.poreSizeLabel}
                    </text>
                  </g>
                );
              })}

              {/* Particle flow indicator line */}
              <line
                x1="36"
                y1="44"
                x2="36"
                y2={layerVisualProps[currentParticleInfo.stoppedBy].y + 22}
                stroke="#0284C7"
                strokeWidth="3"
                strokeDasharray="5 4"
              />
              <circle
                cx="36"
                cy={layerVisualProps[currentParticleInfo.stoppedBy].y + 22}
                r="7"
                fill="#059669"
              />
              <text x="36" y="34" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
                Jalur
              </text>

              {/* Tetes air bersih */}
              <path
                d="M160 374 C160 374 152 385 152 390 A8 8 0 0 0 168 390 C168 385 160 374 160 374 Z"
                fill="#0EA5E9"
              />
              <text x="160" y="407" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="600">
                Air Hasil Jernih
              </text>
            </svg>
          </div>

          <p className="text-xs text-slate-500 text-center">
            Klik salah satu lapisan pada botol untuk membaca detail fungsi dan harganya.
          </p>
        </div>

        {/* Right: Detail Material + Particle Simulation */}
        <div className="lg:col-span-7 space-y-6">
          {/* Material Detail Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Posisi Ideal: Lapisan {selectedMaterial.recommendedPosition}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedMaterial.mechanism}</span>
              </div>
              <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums">
                Est. Harga: Rp{selectedMaterial.priceRp.toLocaleString('id-ID')}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {selectedMaterial.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {selectedMaterial.roleSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-medium text-slate-500">
                  Karakteristik Pori
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-1">
                  {selectedMaterial.poreSizeLabel}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-medium text-slate-500">
                  Target Kontaminan
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-1">
                  {selectedMaterial.stopsContaminant}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 text-sm text-slate-800 leading-relaxed">
              <strong className="font-semibold text-slate-900">Penjelasan Ilmiah: </strong>
              {selectedMaterial.scienceDetail}
            </div>

            {/* Quick selector buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
              {FILTER_MATERIALS.map((mat, idx) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => handleSelectMaterial(mat.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedId === mat.id
                      ? 'border-sky-600 bg-sky-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}. {mat.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Particle Path Simulator */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Uji Jejak Partikel Pencemar
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Pilih jenis kotoran di bawah ini untuk melihat sampai lapisan ke berapa kotoran tersebut tertahan (ditunjukkan garis biru dan titik hijau pada gambar botol).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PARTICLE_TESTS.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => {
                    setActiveParticle(pt.id);
                    handleSelectMaterial(pt.stoppedBy);
                  }}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    activeParticle === pt.id
                      ? 'border-emerald-600 bg-emerald-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-semibold">{pt.label}</div>
                  <div className="text-xs text-slate-500 mt-1">{pt.sizeLabel}</div>
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <span className="font-semibold text-emerald-800">
                Tertahan di Lapisan {stoppedLayerIndex + 1} (
                {FILTER_MATERIALS[stoppedLayerIndex]?.name}):{' '}
              </span>
              {currentParticleInfo.explanation}
            </div>
          </div>
        </div>
      </section>

      {/* Mini Understanding Check */}
      <section aria-labelledby="cek-bahan-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="cek-bahan-heading" className="font-display text-xl font-bold text-slate-900">
              Cek Pemahaman Bahan Filter
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Jawab 2 pertanyaan singkat berikut untuk membuktikan kesiapanmu merancang filter di Bagian 3.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
            {(check1Correct ? 1 : 0) + (check2Correct ? 1 : 0)} / 2 Benar
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Q1 */}
          <div className="rounded-lg border border-slate-200 p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              1. Bahan manakah yang bertugas menyerap bau busuk dan sisa deterjen melalui proses adsorpsi?
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'kerikil', label: 'Batu Kerikil' },
                { id: 'arang-aktif', label: 'Arang Aktif' },
                { id: 'pasir-kasar', label: 'Pasir Kasar' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleCheck(1, opt.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    checkAnswer1 === opt.id
                      ? opt.id === 'arang-aktif'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-red-500 bg-red-50 text-red-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {checkAnswer1 && (
              <p className={`text-xs ${check1Correct ? 'text-emerald-700 font-medium' : 'text-red-700'}`}>
                {check1Correct
                  ? 'Benar! Arang aktif memiliki mikropori karbon untuk mengadsorpsi bau dan zat kimia ringan.'
                  : 'Belum tepat. Kerikil dan pasir hanya menyaring partikel padat, tidak menyerap molekul bau.'}
              </p>
            )}
          </div>

          {/* Q2 */}
          <div className="rounded-lg border border-slate-200 p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              2. Lapisan apakah yang harus berada paling ATAS (tempat air keruh pertama masuk) agar filter tidak tersumbat?
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'kapas', label: 'Kapas / Ijuk' },
                { id: 'pasir-halus', label: 'Pasir Halus' },
                { id: 'kerikil', label: 'Batu Kerikil' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleCheck(2, opt.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    checkAnswer2 === opt.id
                      ? opt.id === 'kerikil'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-red-500 bg-red-50 text-red-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {checkAnswer2 && (
              <p className={`text-xs ${check2Correct ? 'text-emerald-700 font-medium' : 'text-red-700'}`}>
                {check2Correct
                  ? 'Tepat! Kerikil berpori paling besar menahan sampah kasar di atas tanpa menyumbat aliran.'
                  : 'Belum tepat. Jika bahan berpori rapat ditaruh paling atas, lumpur langsung menyumbat permukaan.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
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
          {!allChecksPassed && !isCompleted && (
            <span className="text-xs text-slate-500">
              Jawab kedua pertanyaan cek pemahaman untuk menyelesaikan Bagian 2.
            </span>
          )}
          <button
            type="button"
            disabled={!allChecksPassed && !isCompleted}
            onClick={handleCompleteAndNext}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              allChecksPassed || isCompleted
                ? 'bg-sky-700 text-white hover:bg-sky-800'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              {isCompleted
                ? 'Lanjut ke Bagian 3: Rancang Filtermu'
                : 'Selesaikan & Lanjut ke Bagian 3'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
