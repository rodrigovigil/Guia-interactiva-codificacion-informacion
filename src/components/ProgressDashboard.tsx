import React from 'react';
import { StudentProgress } from '../types';
import { Award, CheckCircle2, BookOpen, Cpu, RotateCcw } from 'lucide-react';

interface ProgressDashboardProps {
  progress: StudentProgress;
  onResetProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ progress, onResetProgress }) => {
  const totalTheory = 4;
  const readTheoryCount = progress.completedTheorySections.length;
  const quizScoresList = Object.values(progress.quizScores);
  const bestQuizScore = quizScoresList.length > 0 ? Math.max(...quizScoresList.map((q) => q.score)) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <span className="text-xs font-semibold px-3 py-1 bg-amber-50 text-amber-700 rounded-full border border-amber-200">
              Panel del Alumno
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2">Progreso y Estadísticas Académicas</h2>
          </div>
          <button
            onClick={onResetProgress}
            className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-medium text-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar Progreso</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg space-y-2">
            <div className="flex items-center space-x-2 text-blue-200 text-sm font-medium">
              <Award className="w-5 h-5 text-amber-300" />
              <span>Puntaje Total</span>
            </div>
            <div className="text-4xl font-extrabold font-mono">{progress.totalPoints} pts</div>
            <p className="text-xs text-blue-100">Acumulado por lectura, simuladores y evaluaciones.</p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-600 text-sm font-medium">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Teoría Leída</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 font-mono">
              {readTheoryCount} / {totalTheory}
            </div>
            <p className="text-xs text-slate-500">Módulos teóricos completados de la guía.</p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-600 text-sm font-medium">
              <Cpu className="w-5 h-5 text-emerald-600" />
              <span>Mejor Puntaje Quiz</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 font-mono">{bestQuizScore} / 10</div>
            <p className="text-xs text-slate-500">Resultado máximo en evaluaciones interactivas.</p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Insignias y Logros Académicos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className={`p-4 rounded-2xl border flex items-center space-x-3 ${
              readTheoryCount === totalTheory ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
            }`}>
              <CheckCircle2 className="w-8 h-8 text-amber-500 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm">Lector Experto</div>
                <div className="text-xs">Completar toda la teoría</div>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border flex items-center space-x-3 ${
              progress.totalPoints >= 30 ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
            }`}>
              <CheckCircle2 className="w-8 h-8 text-blue-500 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm">Maestro de Bits</div>
                <div className="text-xs">Alcanzar 30+ puntos</div>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border flex items-center space-x-3 ${
              bestQuizScore >= 8 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
            }`}>
              <CheckCircle2 className="w-8 h-8 text-emerald-500 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm">Genio de Hamming</div>
                <div className="text-xs">Obtener 8+ en evaluaciones</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
