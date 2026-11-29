import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { Part1Misteri } from './components/Part1Misteri';
import { Part2Lapisan } from './components/Part2Lapisan';
import { Part3Rancang } from './components/Part3Rancang';
import { Part4Kuis } from './components/Part4Kuis';
import { TopNav } from './components/TopNav';
import { PartNumber, SectionId } from './data/stemContent';

const STORAGE_KEY = 'misi_air_jernih_progress_v1';

interface StoredProgress {
  completedParts: PartNumber[];
  quizScore: number | null;
}

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedParts: [], quizScore: null };
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    const validParts = Array.isArray(parsed.completedParts)
      ? parsed.completedParts.filter(
          (n): n is PartNumber => n === 1 || n === 2 || n === 3 || n === 4
        )
      : [];
    const validScore =
      typeof parsed.quizScore === 'number' ? parsed.quizScore : null;
    return { completedParts: validParts, quizScore: validScore };
  } catch {
    return { completedParts: [], quizScore: null };
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [progress, setProgress] = useState<StoredProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }, [progress]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markPartComplete = (part: PartNumber, score?: number) => {
    setProgress((prev) => {
      const nextParts = prev.completedParts.includes(part)
        ? prev.completedParts
        : ([...prev.completedParts, part].sort((a, b) => a - b) as PartNumber[]);
      return {
        completedParts: nextParts,
        quizScore: score !== undefined ? score : prev.quizScore,
      };
    });
  };

  const handleResetProgress = () => {
    setProgress({ completedParts: [], quizScore: null });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeSection={activeSection}
        completedParts={progress.completedParts}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {activeSection === 'home' && (
          <HomePage
            completedParts={progress.completedParts}
            quizScore={progress.quizScore}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'bagian-1' && (
          <Part1Misteri
            isCompleted={progress.completedParts.includes(1)}
            onComplete={() => markPartComplete(1)}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-2' && (
          <Part2Lapisan
            isCompleted={progress.completedParts.includes(2)}
            onComplete={() => markPartComplete(2)}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-3' && (
          <Part3Rancang
            isCompleted={progress.completedParts.includes(3)}
            onComplete={() => markPartComplete(3)}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-4' && (
          <Part4Kuis
            isCompleted={progress.completedParts.includes(4)}
            savedScore={progress.quizScore}
            onComplete={(score) => markPartComplete(4, score)}
            onNavigate={handleNavigate}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Misi Air Jernih · Media Pembelajaran Interaktif (MPI) STEM IPA SMP Kelas VII
          </p>
          <p>Topik: Pencemaran Air &amp; Penjernihan Air Sederhana</p>
        </div>
      </footer>
    </div>
  );
}
