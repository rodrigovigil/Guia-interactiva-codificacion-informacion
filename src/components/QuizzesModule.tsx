import React, { useState } from 'react';
import { quizQuestions } from '../data/quizData';
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowRight } from 'lucide-react';

interface QuizzesModuleProps {
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

export const QuizzesModule: React.FC<QuizzesModuleProps> = ({ onSaveQuizScore }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const question = quizQuestions[currentIndex];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === question.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      const finalScore = score + (selectedOption === question.correctIndex ? 1 : 0);
      onSaveQuizScore('final_exam', finalScore, quizQuestions.length);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {!quizFinished ? (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
              Evaluación Interactiva
            </span>
            <span className="text-sm font-medium text-slate-500 font-mono">
              Pregunta {currentIndex + 1} de {quizQuestions.length}
            </span>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{question.topic}</span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">{question.question}</h3>
          </div>

          <div className="space-y-3">
            {question.options.map((option, idx) => {
              let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
              if (isAnswered) {
                if (idx === question.correctIndex) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                } else if (idx === selectedOption) {
                  btnStyle = 'border-rose-500 bg-rose-50 text-rose-900';
                } else {
                  btnStyle = 'border-slate-200 bg-slate-50 opacity-60 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between text-sm sm:text-base ${btnStyle}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === question.correctIndex && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 ml-2" />}
                  {isAnswered && idx === selectedOption && idx !== question.correctIndex && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 space-y-3 animate-fade-in">
              <h4 className="font-semibold text-blue-900 text-sm">Retroalimentación Automática:</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{question.explanation}</p>
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm ml-auto shadow-sm"
              >
                <span>{currentIndex < quizQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultado Final'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-slate-200 space-y-6">
          <div className="bg-amber-100 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center text-amber-600">
            <Award className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">¡Evaluación Completada!</h2>
            <p className="text-sm text-slate-500 mt-1">Has finalizado el cuestionario teórico-práctico de codificación.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 max-w-xs mx-auto space-y-2">
            <div className="text-xs uppercase font-semibold text-slate-400">Puntaje Obtenido</div>
            <div className="text-4xl font-extrabold text-blue-600 font-mono">
              {score} / {quizQuestions.length}
            </div>
            <div className="text-sm font-medium text-slate-600">
              ({Math.round((score / quizQuestions.length) * 100)}% de aciertos)
            </div>
          </div>
          <button
            onClick={restartQuiz}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Volver a Intentar</span>
          </button>
        </div>
      )}
    </div>
  );
};
