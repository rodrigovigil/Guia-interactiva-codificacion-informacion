import React, { useState } from 'react';
import { theorySections } from '../data/theoryData';
import { BookOpen, CheckCircle, ChevronRight, FileText, Lightbulb } from 'lucide-react';

interface TheoryModuleProps {
  completedTheory: string[];
  onCompleteSection: (id: string) => void;
}

export const TheoryModule: React.FC<TheoryModuleProps> = ({ completedTheory, onCompleteSection }) => {
  const [selectedId, setSelectedId] = useState<string>(theorySections[0].id);

  const currentSection = theorySections.find((s) => s.id === selectedId) || theorySections[0];
  const isCompleted = completedTheory.includes(selectedId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4 py-8">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-1 space-y-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
            Módulos de Teoría
          </h3>
          <div className="space-y-1.5">
            {theorySections.map((sec) => {
              const active = sec.id === selectedId;
              const done = completedTheory.includes(sec.id);
              return (
                <button
                  key={sec.id}
                  onClick={() => setSelectedId(sec.id)}
                  className={`w-full text-left px-3 py-3 rounded-xl transition-all flex items-center justify-between text-sm font-medium ${
                    active
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <BookOpen className={`w-4 h-4 ${active ? 'text-white' : 'text-blue-500'}`} />
                    <span className="line-clamp-1">{sec.title}</span>
                  </div>
                  {done && <CheckCircle className={`w-4 h-4 ${active ? 'text-blue-200' : 'text-emerald-500'}`} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white p-5 rounded-2xl shadow-md border border-blue-700/50">
          <div className="flex items-center space-x-2 text-amber-300 font-semibold mb-2">
            <Lightbulb className="w-5 h-5" />
            <span>Nota Académica UTN</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            Guía de Autoestudio de Arquitectura de Computadoras (UTN Facultad Regional Resistencia).
          </p>
        </div>
      </div>

      {/* Main Content Viewer */}
      <div className="lg:col-span-3 space-y-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
            <div>
              <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                Unidad Teórica
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-2">{currentSection.title}</h2>
            </div>
            <button
              onClick={() => onCompleteSection(currentSection.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>{isCompleted ? 'Módulo Completado' : 'Marcar como Leído'}</span>
            </button>
          </div>

          <p className="text-base font-medium text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200/60 mb-6">
            {currentSection.summary}
          </p>

          <div className="space-y-4 text-slate-600 leading-relaxed">
            {currentSection.content.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {currentSection.subsections && currentSection.subsections.length > 0 && (
            <div className="mt-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 border-l-4 border-blue-600 pl-3">
                Conceptos Clave y Fórmulas
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {currentSection.subsections.map((sub, sIdx) => (
                  <div key={sIdx} className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center space-x-2">
                      <ChevronRight className="w-4 h-4 text-blue-600" />
                      <span>{sub.title}</span>
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
