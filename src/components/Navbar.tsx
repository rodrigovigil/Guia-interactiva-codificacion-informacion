import React from 'react';
import { BookOpen, Cpu, CheckSquare, Award, BarChart2, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalPoints: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, totalPoints }) => {
  const navItems = [
    { id: 'theory', label: 'Teoría Detallada', icon: BookOpen },
    { id: 'simulators', label: 'Simuladores Prácticos', icon: Cpu },
    { id: 'exercises', label: 'Ejercicios de la Guía', icon: ShieldCheck },
    { id: 'quiz', label: 'Evaluaciones', icon: CheckSquare },
    { id: 'progress', label: 'Progreso del Alumno', icon: BarChart2 },
  ];

  return (
    <header className="bg-slate-900 text-white shadow-xl border-b border-blue-600/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('theory')}>
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2.5 rounded-xl shadow-lg border border-blue-400/30">
              <Cpu className="w-8 h-8 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">
                  UTN FRRe - 2025
                </span>
                <span className="text-xs text-slate-400">Arquitectura de Computadoras</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Guía de Codificación de la Información
              </h1>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 shadow-inner">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-medium text-slate-300">Puntaje Académico:</span>
            <span className="text-lg font-bold text-amber-400">{totalPoints} pts</span>
          </div>
        </div>

        <nav className="flex space-x-1 overflow-x-auto pb-3 pt-1 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
