import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, HelpCircle } from 'lucide-react';

export const ExercisesModule: React.FC = () => {
  const [activeEx, setActiveEx] = useState<number>(1);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [checked, setChecked] = useState<boolean | null>(null);

  const exercises = [
    {
      id: 1,
      category: 'Codificación Numérica',
      title: 'BCD (8, 4, 2, 1) - Ejercicio Guía',
      description: 'Codifique el número decimal 70922 en BCD según la Guía de Autoestudio (Página 4).',
      target: '0111 0000 1001 0010 0010',
      hint: 'Cada dígito decimal se representa por separado con 4 bits (8421). 7=0111, 0=0000, 9=1001, 2=0010, 2=0010.',
    },
    {
      id: 2,
      category: 'Codificación Numérica',
      title: 'AIKEN (2, 4, 2, 1) - Ejercicio Guía',
      description: 'Codifique el número decimal 70922 en código AIKEN (Página 5 de la guía).',
      target: '0111 0000 1111 0010 1000',
      hint: 'En Aiken, los dígitos 0-4 tienen pesos similares a BCD y 5-9 usan la ponderación con bit más significativo en 1.',
    },
    {
      id: 3,
      category: 'Codificación Numérica',
      title: 'Exceso de Tres - Ejercicio Guía',
      description: 'Codifique el número decimal 12345 en Exceso de Tres (Página 6 de la guía).',
      target: '0100 0101 0110 0111 1000',
      hint: 'Cada dígito decimal se suma 3 y se convierte a binario de 4 bits. 1+3=4 (0100), 2+3=5 (0101)...',
    },
    {
      id: 4,
      category: 'Código Gray',
      title: 'Código Gray (Binario Reflejado)',
      description: 'Codifique el número decimal 70922 utilizando el código de Gray (Página 7 de la guía).',
      target: '0100 0000 1101 0011 0011',
      hint: 'Cada dígito decimal se sustituye por su equivalente en la tabla de código Gray.',
    },
    {
      id: 5,
      category: 'Control de Paridad',
      title: 'Control de Paridad Par',
      description: 'Indique si el siguiente mensaje verificado con bit de paridad par al principio es Correcto o Incorrecto: 100010100100',
      target: 'Correcta',
      hint: 'Cuente los unos en la cadena total. Si la cantidad de unos es par, es Correcta.',
    },
    {
      id: 6,
      category: 'Control de Paridad',
      title: 'Control de Paridad Impar',
      description: 'Indique el bit de paridad IMPAR (de ceros) al final de la cadena de bits: 100010100100',
      target: '0',
      hint: 'Si la cantidad de unos es par (4 unos), para lograr impar se agrega un 0 al final.',
    },
    {
      id: 7,
      category: 'Código de Hamming',
      title: 'Codificación de Hamming (4 bits)',
      description: 'Con i = 4 bits de información 1101, indique el mensaje Hamming completo de 7 bits.',
      target: '1101110',
      hint: 'Se calculan p0, p1 y p2 con paridad par y se ubican en las posiciones potencias de 2 (1, 2, 4).',
    },
    {
      id: 8,
      category: 'Código de Hamming',
      title: 'Corrección con Hamming (7 bits)',
      description: 'Dado el mensaje recibido 1101111 (con error en pos 3), indique el mensaje Hamming corregido de 7 bits.',
      target: '1101110',
      hint: 'Calcule los síndromes c2c1c0, detecte la posición y corrija invirtiendo el bit erróneo.',
    },
    {
      id: 9,
      category: 'Sistemas de Numeración',
      title: 'Conversión Base 16 a Decimal',
      description: 'Convierta el número hexadecimal 3D4B(16) a su equivalente decimal.',
      target: '15691',
      hint: 'Utilice el Teorema Fundamental de la Numeración con base 16: 3*16^3 + 13*16^2 + 4*16^1 + 11*16^0.',
    },
    {
      id: 10,
      category: 'Sistemas de Numeración',
      title: 'Conversión Decimal a Binario',
      description: 'Convierta el número decimal 38(10) a su forma binaria por divisiones sucesivas.',
      target: '100110',
      hint: 'Divida sucesivamente por 2 guardando los restos de abajo hacia arriba.',
    },
    {
      id: 11,
      category: 'Códigos Numéricos',
      title: 'Código 8, 4, -2, -1',
      description: 'Codifique el dígito decimal 7 en el código ponderado 8, 4, -2, -1.',
      target: '1001',
      hint: '8(1) + 4(0) + (-2)(0) + (-1)(1) = 8 - 1 = 7.',
    },
    {
      id: 12,
      category: 'Código de Hamming',
      title: 'Cálculo de Bits de Paridad (p)',
      description: '¿Cuántos bits de paridad p se necesitan para codificar i = 11 bits de información según la inecuación de Hamming?',
      target: '4',
      hint: 'Pruebe p = 4: 2^4 = 16, y i+p+1 = 11+4+1 = 16. Como 16 >= 16 se cumple, p = 4.',
    },
  ];

  const currentEx = exercises[activeEx - 1];

  const handleCheck = () => {
    const isCorrect = userAnswer.trim().toLowerCase() === currentEx.target.toLowerCase();
    setChecked(isCorrect);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
              {currentEx.category}
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-2">{currentEx.title}</h2>
          </div>
          <div className="flex flex-wrap gap-1.5 max-w-sm">
            {exercises.map((ex) => (
              <button
                key={ex.id}
                onClick={() => {
                  setActiveEx(ex.id);
                  setUserAnswer('');
                  setChecked(null);
                }}
                className={`w-9 h-9 rounded-xl font-bold text-xs transition-all ${
                  activeEx === ex.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ex.id}
              </button>
            ))}
          </div>
        </div>

        <p className="text-slate-700 text-base">{currentEx.description}</p>

        <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
          <label className="block text-sm font-semibold text-slate-700">Respuesta del Estudiante:</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Ingrese su respuesta..."
              className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleCheck}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm transition-all"
            >
              Comprobar
            </button>
          </div>

          {checked !== null && (
            <div className={`p-4 rounded-xl border flex items-center space-x-3 ${
              checked ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}>
              {checked ? <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" /> : <ShieldCheck className="w-5 h-5 text-rose-600 flex-shrink-0" />}
              <div>
                <div className="font-bold">{checked ? '¡Respuesta Correcta!' : 'Respuesta Incorrecta'}</div>
                <div className="text-xs opacity-90 mt-0.5">
                  {checked ? 'Excelente dominio del ejercicio.' : `Solución esperada: ${currentEx.target}`}
                </div>
              </div>
            </div>
          )}

          <div className="text-xs text-slate-500 pt-2 border-t border-slate-200/60 flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <span>Pista de la guía: {currentEx.hint}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
