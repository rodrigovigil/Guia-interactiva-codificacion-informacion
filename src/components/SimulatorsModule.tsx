import React, { useState } from 'react';
import {
  encodeBCD,
  encodeAiken,
  encodeExcess3,
  encodeGray,
  decodeBCD,
  decodeAiken,
  decodeExcess3,
  decodeGray,
  encodeHamming4,
  decodeHamming4,
  encodeHamming8,
  decodeHamming12,
  encodeHamming16,
  decodeHamming21,
  generateInterleavedMatrix,
  encodeASCIIAndEBCDIC,
  decodeAsciiInput,
} from '../utils/codificationUtils';
import { Cpu, Binary, ShieldCheck, Grid, Calculator, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const SimulatorsModule: React.FC = () => {
  const [activeSim, setActiveSim] = useState<'bits' | 'numeric' | 'ebcdic' | 'hamming' | 'interleaved'>('bits');

  // Bits calculator state
  const [situationsN, setSituationsN] = useState<number>(26);

  // Numeric coder state
  const [decimalInput, setDecimalInput] = useState<string>('345');
  const [decodeMode, setDecodeMode] = useState<'bcd' | 'aiken' | 'excess3' | 'gray'>('bcd');
  const [binaryDecodeInput, setBinaryDecodeInput] = useState<string>('001101000101');

  // ASCII & EBCDIC coder state
  const [textInput, setTextInput] = useState<string>('U.T.N.');
  const [decodeFormat, setDecodeFormat] = useState<'hex' | 'bin' | 'oct' | 'dec'>('hex');
  const [asciiDecodeInput, setAsciiDecodeInput] = useState<string>('55 54 4e 20 46 52 52 65 2e');

  // Hamming state
  const [hammingMode, setHammingMode] = useState<'4bit' | '8bit' | '16bit'>('4bit');
  const [hammingInfo4, setHammingInfo4] = useState<string>('1101');
  const [hammingRec4, setHammingRec4] = useState<string>('1101110');

  const [hammingInfo8, setHammingInfo8] = useState<string>('10111001');
  const [hammingRec12, setHammingRec12] = useState<string>('101110010011');
  const [hammingInfo16, setHammingInfo16] = useState<string>('1011010010110101');
  const [hammingRec21, setHammingRec21] = useState<string>(encodeHamming16('1011010010110101').message);

  // Interleaved text state
  const [interleavedText, setInterleavedText] = useState<string>('Dolar');

  // Calculations
  const bitsNeeded = Math.ceil(Math.log2(situationsN > 0 ? situationsN : 1));
  const bcdRes = encodeBCD(decimalInput);
  const aikenRes = encodeAiken(decimalInput);
  const excess3Res = encodeExcess3(decimalInput);
  const grayRes = encodeGray(decimalInput);

  let decodedResult = { decimal: '', valid: true, steps: [] as string[] };
  if (decodeMode === 'bcd') decodedResult = decodeBCD(binaryDecodeInput);
  else if (decodeMode === 'aiken') decodedResult = decodeAiken(binaryDecodeInput);
  else if (decodeMode === 'excess3') decodedResult = decodeExcess3(binaryDecodeInput);
  else if (decodeMode === 'gray') decodedResult = decodeGray(binaryDecodeInput);

  const asciiEbcdicRes = encodeASCIIAndEBCDIC(textInput);
  const decodedAscii = decodeAsciiInput(asciiDecodeInput, decodeFormat);

  const hammingEnc4 = encodeHamming4(hammingInfo4);
  const hammingDec4 = decodeHamming4(hammingRec4);

  const hammingEnc8 = encodeHamming8(hammingInfo8);
  const hammingDec12 = decodeHamming12(hammingRec12);
  const hammingEnc16 = encodeHamming16(hammingInfo16);
  const hammingDec21 = decodeHamming21(hammingRec21);

  const interleavedData = generateInterleavedMatrix(interleavedText);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Simulator Switcher */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
        {[
          { id: 'bits', label: 'Cálculo de Bits (Log2)', icon: Calculator },
          { id: 'numeric', label: 'Códigos Numéricos (Cod/Dec)', icon: Binary },
          { id: 'ebcdic', label: 'ASCII & EBCDIC (Cod/Dec)', icon: Cpu },
          { id: 'hamming', label: 'Código de Hamming (4, 8 y 16 bits)', icon: ShieldCheck },
          { id: 'interleaved', label: 'Paridad Entrelazada', icon: Grid },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeSim === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSim(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-blue-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Simulator 1: Bits Calculator */}
      {activeSim === 'bits' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900">Determinación de Bits necesarios (I = Log₂ N)</h2>
            <p className="text-sm text-slate-500 mt-1">
              Calcula cuántos bits se necesitan para representar una cantidad N de situaciones según las potencias de 2.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700">
                Cantidad de situaciones / informaciones (N):
              </label>
              <input
                type="number"
                min="1"
                max="1000000"
                value={situationsN}
                onChange={(e) => setSituationsN(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl font-mono text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white p-6 rounded-2xl shadow-inner space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">Resultado del cálculo</div>
              <div className="text-3xl font-bold font-mono">
                I = Log₂ ({situationsN}) = {Math.log2(situationsN > 0 ? situationsN : 1).toFixed(3)} bits
              </div>
              <div className="pt-3 border-t border-blue-800 flex items-center justify-between">
                <span className="text-sm text-slate-300">Bits enteros requeridos:</span>
                <span className="text-xl font-bold text-amber-400 font-mono">{bitsNeeded} bits</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulator 2: Numeric Codification & Decoding */}
      {activeSim === 'numeric' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900">Codificación y Decodificación Numérica</h2>
            <p className="text-sm text-slate-500 mt-1">
              Herramienta bidireccional para codificar decimales a BCD/Aiken/Gray y decodificar bloques binarios a decimal.
            </p>
          </div>

          <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-lg">A. Codificación (Decimal ➔ Códigos)</h3>
            <div className="max-w-md">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Número decimal:</label>
              <input
                type="text"
                maxLength={10}
                value={decimalInput}
                onChange={(e) => setDecimalInput(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="font-bold text-sm text-slate-800">BCD (8421)</div>
                <div className="font-mono text-blue-600 font-bold">{bcdRes.binaryString || '---'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="font-bold text-sm text-slate-800">AIKEN (2421)</div>
                <div className="font-mono text-indigo-600 font-bold">{aikenRes.binaryString || '---'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="font-bold text-sm text-slate-800">Exceso de 3</div>
                <div className="font-mono text-emerald-600 font-bold">{excess3Res.binaryString || '---'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="font-bold text-sm text-slate-800">Código Gray</div>
                <div className="font-mono text-amber-600 font-bold">{grayRes.binaryString || '---'}</div>
              </div>
            </div>
          </div>

          <div className="space-y-4 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-900 text-lg">B. Decodificación (Binario ➔ Decimal)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Seleccionar Código:</label>
                <select
                  value={decodeMode}
                  onChange={(e) => setDecodeMode(e.target.value as any)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-900"
                >
                  <option value="bcd">BCD (8421)</option>
                  <option value="aiken">AIKEN (2421)</option>
                  <option value="excess3">Exceso de 3</option>
                  <option value="gray">Código Gray</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Cadena Binaria (multiplo de 4 bits):</label>
                <input
                  type="text"
                  value={binaryDecodeInput}
                  onChange={(e) => setBinaryDecodeInput(e.target.value.replace(/[^01]/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Resultado Decimal:</span>
                <span className={`text-2xl font-extrabold font-mono ${decodedResult.valid ? 'text-blue-600' : 'text-rose-600'}`}>
                  {decodedResult.decimal}
                </span>
              </div>
              <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100">
                {decodedResult.steps.map((st, i) => (
                  <div key={i}>• {st}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulator 3: ASCII & EBCDIC (Cod & Dec) */}
      {activeSim === 'ebcdic' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900">Codificación y Decodificación Alfanumérica (ASCII & EBCDIC)</h2>
            <p className="text-sm text-slate-500 mt-1">
              Conversión exacta de caracteres a EBCDIC (con tabla de traducción estándar) y decodificación de códigos ASCII (Hex, Bin, Octal) a caracteres.
            </p>
          </div>

          {/* Section A: Codification */}
          <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-lg">A. Codificación (Texto ➔ ASCII & EBCDIC)</h3>
            <div className="max-w-md">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Texto de entrada:</label>
              <input
                type="text"
                maxLength={15}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
              />
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="min-w-full border-collapse text-center font-mono text-sm">
                <thead>
                  <tr className="bg-slate-200 text-slate-800">
                    <th className="border border-slate-300 p-2.5">Carácter</th>
                    <th className="border border-slate-300 p-2.5">ASCII Binario</th>
                    <th className="border border-slate-300 p-2.5">ASCII Hex</th>
                    <th className="border border-slate-300 p-2.5">ASCII Octal</th>
                    <th className="border border-slate-300 p-2.5 bg-blue-100 text-blue-900">EBCDIC Hex (Zonal/Estándar)</th>
                  </tr>
                </thead>
                <tbody>
                  {asciiEbcdicRes.chars.map((item, idx) => (
                    <tr key={idx} className="bg-white">
                      <td className="border border-slate-300 p-2.5 font-bold text-blue-600">{item.char}</td>
                      <td className="border border-slate-300 p-2.5 text-slate-700">{item.asciiBin}</td>
                      <td className="border border-slate-300 p-2.5 text-indigo-700">{item.asciiHex}</td>
                      <td className="border border-slate-300 p-2.5 text-emerald-700">{item.asciiOct}</td>
                      <td className="border border-slate-300 p-2.5 bg-blue-50 text-amber-700 font-bold">{item.ebcdicHex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section B: Decoding ASCII -> Character */}
          <div className="space-y-4 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-900 text-lg">B. Decodificación (Código ASCII ➔ Carácter)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Formato de Entrada:</label>
                <select
                  value={decodeFormat}
                  onChange={(e) => setDecodeFormat(e.target.value as any)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-900"
                >
                  <option value="hex">Hexadecimal (ej. 46 2E 42)</option>
                  <option value="bin">Binario (ej. 1000110)</option>
                  <option value="octal">Octal (ej. 106 056)</option>
                  <option value="dec">Decimal (ej. 70 46 66)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Código de Entrada:</label>
                <input
                  type="text"
                  value={asciiDecodeInput}
                  onChange={(e) => setAsciiDecodeInput(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Texto Decodificado:</span>
                <span className="text-2xl font-extrabold font-mono text-blue-600 bg-blue-50 px-4 py-1 rounded-lg">
                  {decodedAscii.result || '---'}
                </span>
              </div>
              <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100">
                {decodedAscii.steps.map((st, i) => (
                  <div key={i}>• {st}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulator 4: Hamming Code */}
      {activeSim === 'hamming' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Simulador de Código de Hamming (4, 8 y 16 bits)</h2>
              <p className="text-sm text-slate-500 mt-1">
                Codifica bloques de 4, 8 o 16 bits; el bloque de 16 bits usa 5 bits de paridad y genera una palabra Hamming de 21 bits.
              </p>
            </div>
            <div className="flex flex-wrap bg-slate-100 p-1 rounded-xl gap-1">
              <button
                onClick={() => setHammingMode('4bit')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  hammingMode === '4bit' ? 'bg-blue-600 text-white shadow' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                Hamming (4 bits info ➔ 7 bits)
              </button>
              <button
                onClick={() => setHammingMode('8bit')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  hammingMode === '8bit' ? 'bg-blue-600 text-white shadow' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                Hamming Byte (8 bits info ➔ 12 bits)
              </button>
              <button
                onClick={() => setHammingMode('16bit')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  hammingMode === '16bit' ? 'bg-blue-600 text-white shadow' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                Hamming (16 bits info ➔ 21 bits)
              </button>
            </div>
          </div>

          {hammingMode === '4bit' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Codificación (4 bits de info)</h3>
                <label className="block text-xs font-semibold text-slate-600">Bits de información (i3 i2 i1 i0):</label>
                <input
                  type="text"
                  maxLength={4}
                  value={hammingInfo4}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^01]/g, '');
                    setHammingInfo4(val);
                    if (val.length === 4) {
                      const enc = encodeHamming4(val);
                      setHammingRec4(enc.message);
                    }
                  }}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingEnc4.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className="font-bold text-blue-600 text-sm">
                  Mensaje Hamming (7 bits): <span className="font-mono text-base">{hammingEnc4.message}</span>
                </div>
              </div>

              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Decodificación (7 bits)</h3>
                <label className="block text-xs font-semibold text-slate-600">Mensaje recibido:</label>
                <input
                  type="text"
                  maxLength={7}
                  value={hammingRec4}
                  onChange={(e) => setHammingRec4(e.target.value.replace(/[^01]/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingDec4.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className={`p-3 rounded-xl border flex items-center space-x-2 ${
                  hammingDec4.isCorrect ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}>
                  {hammingDec4.isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                  <span className="font-bold text-sm">Corregido: <span className="font-mono">{hammingDec4.correctedMessage}</span></span>
                </div>
              </div>
            </div>
          ) : hammingMode === '8bit' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Codificación de Byte (8 bits de info)</h3>
                <label className="block text-xs font-semibold text-slate-600">Bits de información (8 bits):</label>
                <input
                  type="text"
                  maxLength={8}
                  value={hammingInfo8}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^01]/g, '');
                    setHammingInfo8(val);
                    if (val.length === 8) {
                      const enc = encodeHamming8(val);
                      setHammingRec12(enc.message);
                    }
                  }}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingEnc8.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className="font-bold text-blue-600 text-sm">
                  Mensaje Hamming Byte (12 bits): <span className="font-mono text-base">{hammingEnc8.message}</span>
                </div>
              </div>

              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Decodificación de Byte (12 bits)</h3>
                <label className="block text-xs font-semibold text-slate-600">Mensaje recibido (12 bits):</label>
                <input
                  type="text"
                  maxLength={12}
                  value={hammingRec12}
                  onChange={(e) => setHammingRec12(e.target.value.replace(/[^01]/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingDec12.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className={`p-3 rounded-xl border flex items-center space-x-2 ${
                  hammingDec12.isCorrect ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}>
                  {hammingDec12.isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                  <span className="font-bold text-sm">Corregido: <span className="font-mono">{hammingDec12.correctedMessage}</span></span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Codificación (16 bits de información)</h3>
                <label className="block text-xs font-semibold text-slate-600">Bits de información (16 bits):</label>
                <input
                  type="text"
                  maxLength={16}
                  value={hammingInfo16}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^01]/g, '');
                    setHammingInfo16(val);
                    if (val.length === 16) setHammingRec21(encodeHamming16(val).message);
                  }}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingEnc16.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className="font-bold text-blue-600 text-sm">
                  Mensaje Hamming (21 bits): <span className="font-mono text-base break-all">{hammingEnc16.message}</span>
                </div>
              </div>

              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900">Decodificación y corrección (21 bits)</h3>
                <label className="block text-xs font-semibold text-slate-600">Mensaje recibido:</label>
                <input
                  type="text"
                  maxLength={21}
                  value={hammingRec21}
                  onChange={(e) => setHammingRec21(e.target.value.replace(/[^01]/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-mono text-lg text-slate-900"
                />
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  {hammingDec21.steps.map((st, i) => (
                    <div key={i}>• {st}</div>
                  ))}
                </div>
                <div className={`p-3 rounded-xl border flex items-center space-x-2 ${
                  hammingDec21.isCorrect ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}>
                  {hammingDec21.isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                  <span className="font-bold text-sm">Mensaje corregido: <span className="font-mono break-all">{hammingDec21.correctedMessage}</span></span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Simulator 5: Interleaved Parity */}
      {activeSim === 'interleaved' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900">Matriz de Paridad Entrelazada (Horizontal y Vertical)</h2>
            <p className="text-sm text-slate-500 mt-1">
              Construcción de matriz binaria con paridad par horizontal (PH) y vertical (PV) para detección y corrección de múltiples errores.
            </p>
          </div>

          <div className="space-y-4 max-w-md">
            <label className="block text-sm font-semibold text-slate-700">Palabra de entrada (máx 8 caracteres):</label>
            <input
              type="text"
              maxLength={8}
              value={interleavedText}
              onChange={(e) => setInterleavedText(e.target.value || 'D')}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl font-mono text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="overflow-x-auto pt-4">
            <table className="min-w-full border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="bg-slate-100">
                  {interleavedData.chars.map((ch, idx) => (
                    <th key={idx} className="border border-slate-300 p-3 font-bold text-slate-800">{ch}</th>
                  ))}
                  <th className="border border-slate-300 p-3 bg-blue-100 text-blue-900 font-bold">PH</th>
                </tr>
              </thead>
              <tbody>
                {interleavedData.matrix.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((bit, cIdx) => (
                      <td key={cIdx} className="border border-slate-300 p-3 text-slate-700 bg-white">{bit}</td>
                    ))}
                    <td className="border border-slate-300 p-3 bg-blue-50 font-bold text-blue-800">
                      {interleavedData.ph[rIdx]}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-emerald-100 font-bold text-emerald-900">
                  {interleavedData.pv.map((pvBit, cIdx) => (
                    <td key={cIdx} className="border border-slate-300 p-3">{pvBit}</td>
                  ))}
                  <td className="border border-slate-300 p-3 bg-emerald-200">PV/PH</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
