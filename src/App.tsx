/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { TheoryModule } from './components/TheoryModule';
import { SimulatorsModule } from './components/SimulatorsModule';
import { ExercisesModule } from './components/ExercisesModule';
import { QuizzesModule } from './components/QuizzesModule';
import { ProgressDashboard } from './components/ProgressDashboard';
import { StudentProgress } from './types';

const STORAGE_KEY = 'utn_codification_student_progress_2025';

const defaultProgress: StudentProgress = {
  completedTheorySections: [],
  completedSimulators: [],
  quizScores: {},
  solvedExercises: {},
  totalPoints: 10,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('theory');
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // handle storage error
    }
  }, [progress]);

  const handleCompleteTheory = (id: string) => {
    if (progress.completedTheorySections.includes(id)) return;
    setProgress((prev) => ({
      ...prev,
      completedTheorySections: [...prev.completedTheorySections, id],
      totalPoints: prev.totalPoints + 15,
    }));
  };

  const handleSaveQuizScore = (quizId: string, score: number, total: number) => {
    const pointsEarned = score * 5;
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: { score, total, passed: score >= total * 0.7, date: new Date().toLocaleDateString() },
      },
      totalPoints: prev.totalPoints + pointsEarned,
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('¿Desea reiniciar su progreso académico?')) {
      setProgress(defaultProgress);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} totalPoints={progress.totalPoints} />

      <main className="flex-1 pb-16">
        {activeTab === 'theory' && (
          <TheoryModule completedTheory={progress.completedTheorySections} onCompleteSection={handleCompleteTheory} />
        )}
        {activeTab === 'simulators' && <SimulatorsModule />}
        {activeTab === 'exercises' && <ExercisesModule />}
        {activeTab === 'quiz' && <QuizzesModule onSaveQuizScore={handleSaveQuizScore} />}
        {activeTab === 'progress' && <ProgressDashboard progress={progress} onResetProgress={handleResetProgress} />}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-6 border-t border-slate-800 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-300">
            Arquitectura de Computadoras • Guía de Autoestudio: Codificación de la Información
          </p>
          <p className="text-slate-400 font-medium">
            Desarrollado con AI Studio por Ing. Rodrigo Vigil
          </p>
          <p className="text-slate-500">
            Universidad Tecnológica Nacional • Facultad Regional Resistencia (UTN FRRe) • Ciclo Lectivo 2025
          </p>
        </div>
      </footer>
    </div>
  );
}
