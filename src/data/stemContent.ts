export type SectionId = 'home' | 'bagian-1' | 'bagian-2' | 'bagian-3' | 'bagian-4';

export type PartNumber = 1 | 2 | 3 | 4;

export interface MissionPartMeta {
  number: PartNumber;
  id: Exclude<SectionId, 'home'>;
  title: string;
  shortTitle: string;
  stemFocus: string;
  summary: string;
  durationLabel: string;
}

export const MISSION_PARTS: MissionPartMeta[] = [
  {
    number: 1,
    id: 'bagian-1',
    title: 'Misteri Air Keruh',
    shortTitle: '1. Misteri',
    stemFocus: 'Sains · Pencemaran Air',
    summary:
      'Selidiki sampel air sungai di belakang sekolah melalui uji fisik, kimia, dan biologi untuk menemukan sumber pencemarannya.',
    durationLabel: 'Eksplorasi Kasus',
  },
  {
    number: 2,
    id: 'bagian-2',
    title: 'Kenali Lapisan Filter',
    shortTitle: '2. Lapisan',
    stemFocus: 'Teknologi · Media Penyaring',
    summary:
      'Pelajari cara kerja kerikil, pasir, arang aktif, dan kapas/ijuk dalam menyaring kotoran padat serta menyerap bau.',
    durationLabel: 'Lab Struktur Pori',
  },
  {
    number: 3,
    id: 'bagian-3',
    title: 'Rancang Filtermu',
    shortTitle: '3. Rancang',
    stemFocus: 'Rekayasa & Matematika · Purwarupa',
    summary:
      'Susun lapisan filter dari bahan murah sesuai anggaran Rp10.000, lalu uji aliran air keruh secara langsung di simulator.',
    durationLabel: 'Simulasi Uji Aliran',
  },
  {
    number: 4,
    id: 'bagian-4',
    title: 'Kuis Air Jernih',
    shortTitle: '4. Kuis',
    stemFocus: 'Evaluasi · Pemahaman Terpadu',
    summary:
      'Uji pemahamanmu mengenai indikator pencemaran air, prinsip kerja penyaringan, dan pemecahan masalah filter sederhana.',
    durationLabel: '8 Soal Interaktif',
  },
];

// ==========================================
// BAGIAN 1: MISTERI AIR KERUH (FITUR 3)
// ==========================================

export interface RiverSampleTest {
  id: 'fisik' | 'kimia' | 'biologi';
  title: string;
  subtitle: string;
  parameters: {
    label: string;
    riverValue: string;
    normalValue: string;
    status: 'bahaya' | 'waspada' | 'normal';
    note: string;
  }[];
  findingSummary: string;
}

export const RIVER_SAMPLE_TESTS: RiverSampleTest[] = [
  {
    id: 'fisik',
    title: 'Uji Fisik Air',
    subtitle: 'Mengamati warna, bau, suhu, dan padatan terlarut/tersuspensi',
    parameters: [
      {
        label: 'Tingkat Kekeruhan',
        riverValue: '180 NTU',
        normalValue: '≤ 5 NTU (Air Bersih)',
        status: 'bahaya',
        note: 'Partikel lumpur, serpihan tanah, dan sisa sampah organik melayang di dalam air sehingga cahaya terhalang.',
      },
      {
        label: 'Warna & Bau',
        riverValue: 'Cokelat kehijauan · Bau busuk & sabun',
        normalValue: 'Jernih · Tidak berbau',
        status: 'bahaya',
        note: 'Bau menyengat berasal dari pembusukan bahan organik dan sisa deterjen.',
      },
      {
        label: 'Suhu Air',
        riverValue: '29,5 °C',
        normalValue: '25–28 °C',
        status: 'waspada',
        note: 'Sedikit lebih hangat akibat paparan matahari pada air keruh yang menyerap panas lebih cepat.',
      },
    ],
    findingSummary:
      'Secara fisik, air sungai mengandung banyak partikel padat tersuspensi (lumpur & serasah) serta senyawa penyebab bau.',
  },
  {
    id: 'kimia',
    title: 'Uji Kimia Sederhana',
    subtitle: 'Mengukur derajat keasaman (pH), oksigen terlarut, dan zat kimia rumah tangga',
    parameters: [
      {
        label: 'Derajat Keasaman (pH)',
        riverValue: '8,4 (Agak Basa)',
        normalValue: '6,5 – 8,0',
        status: 'waspada',
        note: 'pH naik cenderung basa karena masuknya air buangan deterjen atau sabun dari selokan sekitar sekolah.',
      },
      {
        label: 'Oksigen Terlarut (DO)',
        riverValue: '2,8 mg/L',
        normalValue: '≥ 5,0 mg/L',
        status: 'bahaya',
        note: 'Kadar oksigen rendah membuat ikan sulit bernapas karena oksigen habis dipakai bakteri pengurai sampah.',
      },
      {
        label: 'Kadar Fosfat & Deterjen',
        riverValue: 'Tinggi (Berbusa saat dikocok)',
        normalValue: '0 mg/L (Tidak berbusa)',
        status: 'bahaya',
        note: 'Fosfat dari deterjen memicu pertumbuhan lumut/ganggang berlebih di permukaan sungai.',
      },
    ],
    findingSummary:
      'Secara kimia, terdapat limbah deterjen (surfaktan & fosfat) yang membuat air sedikit basa dan menurunkan oksigen terlarut.',
  },
  {
    id: 'biologi',
    title: 'Uji Biologi & Bioindikator',
    subtitle: 'Mengamati makhluk hidup penunjuk kualitas air (bioindikator) dan mikroba',
    parameters: [
      {
        label: 'Bakteri Coliform / E. coli',
        riverValue: 'Terdeteksi Tinggi',
        normalValue: '0 koloni / 100 mL (Air Minum)',
        status: 'bahaya',
        note: 'Menunjukkan adanya pencemaran limbah domestik organik dan tidak aman diminum langsung.',
      },
      {
        label: 'Hewan Air (Bioindikator)',
        riverValue: 'Cacing Tubifex & Jentik Nyamuk',
        normalValue: 'Capung jarum, udang kecil, ikan nila',
        status: 'bahaya',
        note: 'Cacing merah (Tubifex) mampu bertahan di air miskin oksigen dan tercemar berat.',
      },
      {
        label: 'Populasi Ganggang / Lumut',
        riverValue: 'Tumbuh Lebat di Tepian',
        normalValue: 'Terkendali & Seimbang',
        status: 'waspada',
        note: 'Tanda awal eutrofikasi akibat menumpuknya nutrien dari limbah organik dan deterjen.',
      },
    ],
    findingSummary:
      'Secara biologi, tidak ditemukan hewan peka polusi seperti udang air tawar; justru cacing indikator air tercemar dan bakteri berkembang pesat.',
  },
];

export interface RiverClue {
  id: string;
  sourceName: string;
  description: string;
  correctCategory: 'fisik' | 'kimia' | 'biologi';
  explanation: string;
}

export const RIVER_CLUES: RiverClue[] = [
  {
    id: 'clue-lumpur',
    sourceName: 'Limpasan Tanah & Sampah Plastik',
    description: 'Saat hujan, tanah dari tebing sungai terbawa arus bersama plastik dan ranting sehingga air tampak cokelat keruh.',
    correctCategory: 'fisik',
    explanation:
      'Lumpur dan serpihan padat mengubah kejernihan, warna, serta meningkatkan kekeruhan (NTU) — ini merupakan pencemaran fisik.',
  },
  {
    id: 'clue-deterjen',
    sourceName: 'Air Cucian & Limbah Sabun Kantin',
    description: 'Saluran pembuangan mencuci piring dan pakaian mengalirkan air berbusa dengan bau menyengat ke sungai.',
    correctCategory: 'kimia',
    explanation:
      'Sabun dan deterjen mengandung zat kimia surfaktan dan fosfat yang mengubah pH dan mencemari air secara kimiawi.',
  },
  {
    id: 'clue-organik',
    sourceName: 'Sisa Makanan & Limbah Organik Membusuk',
    description: 'Bakteri pengurai berkembang sangat banyak memakan sisa makanan yang dibuang ke sungai, menguras oksigen terlarut.',
    correctCategory: 'biologi',
    explanation:
      'Ledakan populasi bakteri pengurai dan mikroorganisme patogen akibat limbah organik merupakan indikator pencemaran biologis.',
  },
];

// ==========================================
// BAGIAN 2: KENALI LAPISAN FILTER (FITUR 5)
// ==========================================

export type MaterialId =
  | 'kerikil'
  | 'pasir-kasar'
  | 'pasir-halus'
  | 'arang-aktif'
  | 'kapas-ijuk';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  shortName: string;
  priceRp: number;
  poreSizeLabel: string;
  mechanism: 'Filtrasi Mekanis Kasar' | 'Filtrasi Mekanis Sedang' | 'Filtrasi Mekanis Halus' | 'Adsorpsi Kimia & Bau' | 'Penahan Serat Akhir';
  recommendedPosition: number; // 1 = paling atas, 5 = paling bawah
  colorHex: string;
  patternBg: string;
  roleSummary: string;
  scienceDetail: string;
  stopsContaminant: 'Sampah besar & daun' | 'Pasir & serpihan sedang' | 'Lumpur halus (koloid)' | 'Bau, warna terlarut & sisa kimia' | 'Menahan butiran arang & pasir agar tidak lolos';
}

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil',
    shortName: 'Kerikil',
    priceRp: 1000,
    poreSizeLabel: 'Pori besar (5 – 15 mm)',
    mechanism: 'Filtrasi Mekanis Kasar',
    recommendedPosition: 1,
    colorHex: '#64748B',
    patternBg: 'bg-slate-500',
    roleSummary: 'Menyaring kotoran padat berukuran besar (daun, ranting, kerikil kecil) di bagian paling atas.',
    scienceDetail:
      'Kerikil ditempatkan di lapisan teratas agar kotoran kasar langsung tertahan dan celah aliran air tetap terbuka sehingga lapisan di bawahnya tidak cepat tersumbat.',
    stopsContaminant: 'Sampah besar & daun',
  },
  {
    id: 'pasir-kasar',
    name: 'Pasir Kasar',
    shortName: 'Pasir Kasar',
    priceRp: 1000,
    poreSizeLabel: 'Pori sedang (1 – 2 mm)',
    mechanism: 'Filtrasi Mekanis Sedang',
    recommendedPosition: 2,
    colorHex: '#D97706',
    patternBg: 'bg-amber-600',
    roleSummary: 'Menangkap partikel kotoran berukuran sedang dan meratakan aliran air menuju lapisan lebih halus.',
    scienceDetail:
      'Butiran pasir kasar menahan serpihan lumpur yang lolos dari kerikil sekaligus mencegah aliran air menyembur terlalu deras ke pasir halus.',
    stopsContaminant: 'Pasir & serpihan sedang',
  },
  {
    id: 'pasir-halus',
    name: 'Pasir Halus (Silika)',
    shortName: 'Pasir Halus',
    priceRp: 1500,
    poreSizeLabel: 'Pori kecil (0,2 – 0,5 mm)',
    mechanism: 'Filtrasi Mekanis Halus',
    recommendedPosition: 3,
    colorHex: '#F59E0B',
    patternBg: 'bg-amber-300',
    roleSummary: 'Menyaring partikel lumpur lembut yang menyebabkan air berwarna cokelat keruh.',
    scienceDetail:
      'Celah antarpasir yang sangat rapat memerangkap partikel tersuspensi halus (lumpur) sehingga air mulai tampak bening secara visual.',
    stopsContaminant: 'Lumpur halus (koloid)',
  },
  {
    id: 'arang-aktif',
    name: 'Arang Aktif / Batok Kelapa',
    shortName: 'Arang Aktif',
    priceRp: 3000,
    poreSizeLabel: 'Mikropori karbon (sangat halus)',
    mechanism: 'Adsorpsi Kimia & Bau',
    recommendedPosition: 4,
    colorHex: '#1E293B',
    patternBg: 'bg-slate-800',
    roleSummary: 'Menyerap bau busuk, zat pewarna terlarut, dan sisa zat kimia ringan seperti deterjen.',
    scienceDetail:
      'Arang aktif bekerja bukan sekadar menyaring, melainkan dengan proses ADSORPSI: molekul bau dan zat kimia menempel kuat pada jutaan pori mikroskopis di permukaan karbon.',
    stopsContaminant: 'Bau, warna terlarut & sisa kimia',
  },
  {
    id: 'kapas-ijuk',
    name: 'Kapas / Ijuk / Kain Kasa',
    shortName: 'Kapas / Ijuk',
    priceRp: 1500,
    poreSizeLabel: 'Serat rapat berlapis',
    mechanism: 'Penahan Serat Akhir',
    recommendedPosition: 5,
    colorHex: '#E2E8F0',
    patternBg: 'bg-slate-200',
    roleSummary: 'Lapisan penahan paling bawah agar butiran arang dan pasir halus tidak ikut keluar ke wadah penampung.',
    scienceDetail:
      'Serat kapas atau ijuk berfungsi sebagai penyangga dasar botol sekaligus penyaring akhir serbuk karbon agar air yang menetes benar-benar bersih tanpa ampas.',
    stopsContaminant: 'Menahan butiran arang & pasir agar tidak lolos',
  },
];

export type ParticleTestType = 'kasar' | 'lumpur' | 'bau-kimia';

export interface ParticleTestInfo {
  id: ParticleTestType;
  label: string;
  sizeLabel: string;
  stoppedBy: MaterialId;
  explanation: string;
}

export const PARTICLE_TESTS: ParticleTestInfo[] = [
  {
    id: 'kasar',
    label: 'Serpihan Daun & Sampah Kasar',
    sizeLabel: 'Diameter > 3 mm',
    stoppedBy: 'kerikil',
    explanation: 'Langsung tertahan di lapisan paling atas (Batu Kerikil) sehingga tidak menyumbat lapisan di bawahnya.',
  },
  {
    id: 'lumpur',
    label: 'Partikel Lumpur Halus Penyebab Keruh',
    sizeLabel: 'Diameter 0,05 – 0,3 mm',
    stoppedBy: 'pasir-halus',
    explanation: 'Lolos dari kerikil dan pasir kasar, lalu terperangkap di celah rapat Pasir Halus.',
  },
  {
    id: 'bau-kimia',
    label: 'Molekul Bau Busuk & Sisa Deterjen',
    sizeLabel: 'Ukuran molekuler (terlarut)',
    stoppedBy: 'arang-aktif',
    explanation: 'Partikel terlarut tidak bisa disaring pasir biasa; molekulnya diserap (adsorpsi) oleh permukaan berpori Arang Aktif.',
  },
];

// ==========================================
// BAGIAN 3: RANCANG FILTERMU (FITUR 6)
// ==========================================

export type LayerSlotValue = MaterialId | null;

export interface SimulationEvaluation {
  totalCostRp: number;
  withinBudget: boolean;
  turbidityNTU: number; // Awal 180 NTU -> Target <= 5 NTU
  odorResult: 'Tidak Berbau' | 'Agak Berbau' | 'Masih Berbau Busuk';
  flowStatus: 'Lancar' | 'Lambat' | 'Tersumbat';
  phEstimate: string;
  waterColorHex: string;
  waterLabel: string;
  passed: boolean;
  scorePercent: number;
  feedbackItems: {
    type: 'sukses' | 'peringatan' | 'perbaikan';
    title: string;
    detail: string;
  }[];
  cloggedAtSlotIndex: number | null; // 0..4 jika tersumbat di lapisan tertentu
}

export const MAX_BUDGET_RP = 10000;

export function evaluateFilterDesign(slots: LayerSlotValue[]): SimulationEvaluation {
  const filledMaterials = slots
    .map((id, index) => ({
      index,
      mat: id ? FILTER_MATERIALS.find((m) => m.id === id) || null : null,
    }))
    .filter((item): item is { index: number; mat: FilterMaterial } => item.mat !== null);

  const totalCostRp = filledMaterials.reduce((sum, item) => sum + item.mat.priceRp, 0);
  const withinBudget = totalCostRp <= MAX_BUDGET_RP;

  if (filledMaterials.length === 0) {
    return {
      totalCostRp: 0,
      withinBudget: true,
      turbidityNTU: 180,
      odorResult: 'Masih Berbau Busuk',
      flowStatus: 'Lancar',
      phEstimate: '8,4',
      waterColorHex: '#856B47',
      waterLabel: 'Sangat Keruh (Belum Disaring)',
      passed: false,
      scorePercent: 0,
      cloggedAtSlotIndex: null,
      feedbackItems: [
        {
          type: 'perbaikan',
          title: 'Botol Filter Masih Kosong',
          detail: 'Tambahkan minimal 4–5 lapisan bahan penyaring dari atas ke bawah sebelum mengalirkan air keruh.',
        },
      ],
    };
  }

  const hasKerikil = filledMaterials.some((f) => f.mat.id === 'kerikil');
  const hasPasirKasar = filledMaterials.some((f) => f.mat.id === 'pasir-kasar');
  const hasPasirHalus = filledMaterials.some((f) => f.mat.id === 'pasir-halus');
  const hasArang = filledMaterials.some((f) => f.mat.id === 'arang-aktif');
  const hasKapas = filledMaterials.some((f) => f.mat.id === 'kapas-ijuk');

  const feedbackItems: SimulationEvaluation['feedbackItems'] = [];
  let turbidityNTU = 180;
  let flowStatus: SimulationEvaluation['flowStatus'] = 'Lancar';
  let cloggedAtSlotIndex: number | null = null;

  // Cek urutan kasar ke halus (gradient check)
  // Posisi 1: kerikil, 2: pasir-kasar, 3: pasir-halus, 4: arang-aktif, 5: kapas-ijuk
  const topFilled = filledMaterials[0];
  const bottomFilled = filledMaterials[filledMaterials.length - 1];

  // Cek apakah bahan halus ditaruh di paling atas sebelum kerikil/pasir kasar
  if (topFilled.mat.id === 'kapas-ijuk' || topFilled.mat.id === 'pasir-halus') {
    flowStatus = 'Tersumbat';
    cloggedAtSlotIndex = topFilled.index;
    feedbackItems.push({
      type: 'perbaikan',
      title: 'Filter Cepat Tersumbat di Lapisan Atas',
      detail: `${topFilled.mat.name} memiliki pori terlalu rapat untuk diletakkan paling atas. Lumpur dan sampah kasar langsung menyumbat celahnya! Letakkan Batu Kerikil di lapisan teratas.`,
    });
  }

  // Cek gradasi urutan antar lapisan
  let orderInversions = 0;
  for (let i = 0; i < filledMaterials.length - 1; i++) {
    const curr = filledMaterials[i].mat;
    const next = filledMaterials[i + 1].mat;
    if (curr.recommendedPosition > next.recommendedPosition) {
      // Khusus jika kapas ditaruh bukan di paling bawah
      orderInversions++;
    }
  }

  // Hitung penurunan kekeruhan
  if (hasKerikil) turbidityNTU -= 35;
  if (hasPasirKasar) turbidityNTU -= 45;
  if (hasPasirHalus) turbidityNTU -= 70;
  if (hasArang) turbidityNTU -= 18;
  if (hasKapas) turbidityNTU -= 8;

  // Penalti jika kapas tidak di posisi terbawah (serbuk arang/pasir bocor keluar)
  const kapasItem = filledMaterials.find((f) => f.mat.id === 'kapas-ijuk');
  const lastIsKapas = bottomFilled.mat.id === 'kapas-ijuk';
  if (!hasKapas) {
    turbidityNTU = Math.max(turbidityNTU, 24);
    feedbackItems.push({
      type: 'peringatan',
      title: 'Tidak Ada Penahan Bawah (Kapas / Ijuk)',
      detail: 'Tanpa kapas atau ijuk di bagian paling bawah, butiran pasir halus dan serbuk arang ikut hanyut ke gelas penampung.',
    });
  } else if (!lastIsKapas && kapasItem && kapasItem.index !== topFilled.index) {
    turbidityNTU += 14;
    feedbackItems.push({
      type: 'peringatan',
      title: 'Posisi Kapas / Ijuk Kurang Tepat',
      detail: 'Kapas atau ijuk sebaiknya berada di lapisan paling bawah (Lapisan 5) agar mampu menahan pasir dan serbuk arang tidak ikut keluar.',
    });
  }

  // Penalti jika urutan terbalik
  if (orderInversions > 0 && flowStatus !== 'Tersumbat') {
    turbidityNTU += orderInversions * 10;
    flowStatus = 'Lambat';
    feedbackItems.push({
      type: 'peringatan',
      title: 'Urutan Ukuran Pori Belum Bertingkat Rapi',
      detail: 'Prinsip filtrasi bertingkat bekerja paling baik jika disusun dari pori terbesar di atas (Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif → Kapas/Ijuk di bawah).',
    });
  }

  // Cek Arang Aktif untuk bau & kimia
  let odorResult: SimulationEvaluation['odorResult'] = 'Masih Berbau Busuk';
  let phEstimate = '8,3';
  if (hasArang) {
    odorResult = orderInversions <= 1 ? 'Tidak Berbau' : 'Agak Berbau';
    phEstimate = '7,2';
    if (orderInversions === 0) {
      feedbackItems.push({
        type: 'sukses',
        title: 'Adsorpsi Bau & Zat Kimia Optimal',
        detail: 'Arang aktif menyerap bau busuk dan sisa deterjen sehingga pH air kembali netral di kisaran 7,2.',
      });
    }
  } else {
    odorResult = hasPasirHalus ? 'Agak Berbau' : 'Masih Berbau Busuk';
    phEstimate = '8,1';
    feedbackItems.push({
      type: 'perbaikan',
      title: 'Air Masih Berbau (Belum Ada Arang Aktif)',
      detail: 'Kerikil dan pasir hanya menyaring kotoran padat. Tambahkan Arang Aktif untuk menyerap bau busuk dan zat kimia terlarut melalui proses adsorpsi.',
    });
  }

  // Cek kecukupan jumlah lapisan
  if (filledMaterials.length < 4) {
    turbidityNTU = Math.max(turbidityNTU, 22);
    feedbackItems.push({
      type: 'peringatan',
      title: 'Jumlah Lapisan Terlalu Sedikit',
      detail: 'Gunakan minimal 4–5 lapisan penyaring lengkap agar kotoran kasar, lumpur halus, dan bau dapat tertangani sekaligus.',
    });
  }

  if (!withinBudget) {
    feedbackItems.push({
      type: 'perbaikan',
      title: 'Anggaran Melebihi Batas Rp10.000',
      detail: `Total biaya bahan Rp${totalCostRp.toLocaleString('id-ID')} melebihi batas Rp10.000. Hindari pengulangan bahan mahal secara berlebihan.`,
    });
  }

  turbidityNTU = Math.max(3, Math.min(180, turbidityNTU));

  const isClear = turbidityNTU <= 5;
  const isOdorFree = odorResult === 'Tidak Berbau';
  const passed = isClear && isOdorFree && flowStatus !== 'Tersumbat' && withinBudget && orderInversions === 0;

  if (passed && feedbackItems.every((f) => f.type === 'sukses')) {
    feedbackItems.unshift({
      type: 'sukses',
      title: 'Desain Filter Berhasil Optimal!',
      detail:
        'Susunan bertingkat dari pori besar ke kecil mampu menyaring lumpur secara bertahap tanpa tersumbat, arang aktif menyerap bau, dan kapas menahan serbuk halus dengan biaya hemat.',
    });
  }

  // Warna air hasil
  let waterColorHex = '#856B47';
  let waterLabel = 'Sangat Keruh';
  if (turbidityNTU <= 5) {
    waterColorHex = '#BAE6FD';
    waterLabel = 'Jernih (Layak Keperluan Bersih)';
  } else if (turbidityNTU <= 20) {
    waterColorHex = '#E2E8F0';
    waterLabel = 'Agak Keruh';
  } else if (turbidityNTU <= 65) {
    waterColorHex = '#CBD5B1';
    waterLabel = 'Masih Keruh';
  }

  let scorePercent = 0;
  scorePercent += Math.round(((180 - turbidityNTU) / 177) * 50);
  if (odorResult === 'Tidak Berbau') scorePercent += 25;
  else if (odorResult === 'Agak Berbau') scorePercent += 10;
  if (flowStatus === 'Lancar') scorePercent += 15;
  else if (flowStatus === 'Lambat') scorePercent += 7;
  if (withinBudget) scorePercent += 10;
  scorePercent = Math.max(0, Math.min(100, scorePercent));

  return {
    totalCostRp,
    withinBudget,
    turbidityNTU,
    odorResult,
    flowStatus,
    phEstimate,
    waterColorHex,
    waterLabel,
    passed,
    scorePercent,
    feedbackItems,
    cloggedAtSlotIndex,
  };
}

// ==========================================
// BAGIAN 4: KUIS AIR JERNIH (FITUR 8)
// ==========================================

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Indikator Fisik Pencemaran',
    question:
      'Saat mengamati air sungai di belakang sekolah, siswa mencatat air berwarna cokelat keruh (180 NTU) dan berbau busuk. Pengamatan tersebut termasuk pemeriksaan indikator secara...',
    options: [
      'Kimia, karena mengukur kadar oksigen terlarut',
      'Fisik, karena diamati dari kekeruhan, warna, dan bau',
      'Biologi, karena menghitung jumlah bakteri pengurai',
      'Geologi, karena berasal dari batu sungai',
    ],
    correctIndex: 1,
    explanation:
      'Warna, kekeruhan, bau, rasa, dan suhu adalah parameter/indikator fisik kualitas air yang dapat diamati langsung oleh panca indra maupun turbidimeter.',
  },
  {
    id: 2,
    topic: 'Dampak Limbah Rumah Tangga',
    question:
      'Mengapa pembuangan limbah deterjen dan sisa makanan ke sungai dapat menyebabkan ikan-ikan di sungai mati lemas?',
    options: [
      'Deterjen membekukan air sungai di malam hari',
      'Bakteri pengurai menghabiskan oksigen terlarut (DO) saat menguraikan limbah dan fosfat memicu eutrofikasi',
      'Ikan tidak menyukai warna air yang menjadi bening',
      'Limbah makanan mengubah air sungai menjadi terlalu asin',
    ],
    correctIndex: 1,
    explanation:
      'Penguraian limbah organik oleh bakteri menguras kadar oksigen terlarut (DO), sementara fosfat deterjen memicu ledakan lumut (eutrofikasi) yang menutupi cahaya matahari dan memperparah kekurangan oksigen.',
  },
  {
    id: 3,
    topic: 'Bioindikator Air Tercemar',
    question:
      'Dalam pengamatan biologi di sungai yang keruh dan miskin oksigen, makhluk hidup manakah yang biasanya paling banyak bertahan hidup sebagai penunjuk pencemaran berat?',
    options: [
      'Udang air tawar dan larva capung jarum',
      'Ikan mas dan ikan nila ukuran besar',
      'Cacing Tubifex (cacing sutra merah) dan jentik nyamuk',
      'Terumbu karang dan bintang laut',
    ],
    correctIndex: 2,
    explanation:
      'Cacing Tubifex mampu bertahan hidup pada lingkungan perairan dengan kadar oksigen sangat rendah sehingga menjadi bioindikator pencemaran berat.',
  },
  {
    id: 4,
    topic: 'Fungsi Lapisan Kerikil',
    question:
      'Mengapa dalam pembuatan filter air sederhana dari botol plastik, Batu Kerikil harus ditempatkan di lapisan paling atas?',
    options: [
      'Agar air sungai langsung berubah menjadi tidak berbau',
      'Untuk menyaring sampah dan partikel berukuran besar terlebih dahulu agar lapisan halus di bawahnya tidak cepat tersumbat',
      'Karena batu kerikil merupakan bahan paling mahal',
      'Untuk menahan serbuk kapas agar tidak hanyut ke bawah',
    ],
    correctIndex: 1,
    explanation:
      'Prinsip filtrasi bertingkat menempatkan media berpori paling besar (kerikil) di bagian atas supaya kotoran besar tertahan dulu tanpa menyumbat pasir halus.',
  },
  {
    id: 5,
    topic: 'Mekanisme Adsorpsi Arang Aktif',
    question:
      'Setelah disaring dengan kerikil dan pasir, air sudah tampak jernih tetapi masih berbau sabun. Bahan murah manakah yang perlu ditambahkan untuk mengatasi bau tersebut?',
    options: [
      'Menambah batu kerikil lebih tebal',
      'Menambahkan Arang Aktif (arang batok kelapa) karena memiliki mikropori untuk mengadsorpsi bau dan zat kimia',
      'Mengganti botol plastik dengan botol kaca',
      'Mengaduk air saringan dengan tanah liat',
    ],
    correctIndex: 1,
    explanation:
      'Arang aktif memiliki jutaan pori mikroskopis yang mampu mengikat (mengadsorpsi) molekul penyebab bau, warna terlarut, dan sisa deterjen.',
  },
  {
    id: 6,
    topic: 'Urutan Filter yang Tepat',
    question:
      'Urutan lapisan penyaring dari ATAS (tempat masuk air keruh) ke BAWAH (dekat tutup botol) yang paling tepat adalah...',
    options: [
      'Kapas → Pasir Halus → Arang Aktif → Kerikil',
      'Arang Aktif → Kerikil → Kapas → Pasir Kasar',
      'Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif → Kapas/Ijuk',
      'Pasir Halus → Kerikil → Kapas → Pasir Kasar → Arang Aktif',
    ],
    correctIndex: 2,
    explanation:
      'Susunan dari atas ke bawah mengikuti pengecilan ukuran pori (Kerikil → Pasir Kasar → Pasir Halus), lalu adsorpsi bau oleh Arang Aktif, dan ditutup Kapas/Ijuk di paling bawah sebagai penahan butiran.',
  },
  {
    id: 7,
    topic: 'Pemecahan Masalah (Troubleshooting)',
    question:
      'Kelompok Andi meletakkan kapas tepat di lapisan paling atas. Setelah dituang air sungai yang keruh, air berhenti mengalir dalam 10 detik. Apa penyebab utamanya?',
    options: [
      'Kapas menyerap semua oksigen di dalam air',
      'Pori kapas yang sangat rapat langsung tertutup oleh lumpur dan kotoran kasar sehingga tersumbat',
      'Arang aktif di bawah kapas memantulkan air ke atas',
      'Botol plastik terlalu transparan',
    ],
    correctIndex: 1,
    explanation:
      'Jika media berpori rapat seperti kapas atau pasir halus diletakkan di atas, lumpur dan serasah langsung menyumbat celah permukaan. Kapas harus berada di posisi paling bawah.',
  },
  {
    id: 8,
    topic: 'Keamanan Air Hasil Filtrasi',
    question:
      'Air sungai yang berhasil disaring menggunakan filter botol sederhana kini sudah jernih (≤ 5 NTU) dan tidak berbau. Apakah air tersebut sudah boleh langsung diminum tanpa dimasak?',
    options: [
      'Boleh langsung diminum karena sudah bening seperti air kemasan',
      'Boleh langsung diminum asalkan diberi batu kerikil lebih banyak',
      'Belum boleh langsung diminum; filter sederhana belum membunuh seluruh bakteri/kuman (seperti E. coli), sehingga perlu direbus atau didisinfeksi terlebih dahulu',
      'Tidak boleh digunakan bahkan untuk menyiram tanaman',
    ],
    correctIndex: 2,
    explanation:
      'Filter fisik dan arang aktif efektif menjernihkan partikel dan menghilangkan bau, tetapi bakteri mikroskopis masih dapat lolos. Untuk dikonsumsi sebagai air minum, air wajib dimasak hingga mendidih (100 °C).',
  },
];
