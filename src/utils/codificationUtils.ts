/**
 * Utility functions for coding, decoding, Hamming, Gray, BCD, Aiken, Excess-3, Interleaved Parity, ASCII, and EBCDIC.
 */

// BCD 8421 decoding
export function decodeBCD(binaryStr: string): { decimal: string; valid: boolean; steps: string[] } {
  const clean = binaryStr.replace(/\s+/g, '');
  if (clean.length % 4 !== 0) {
    return { decimal: 'Error: Longitud debe ser múltiplo de 4', valid: false, steps: ['La cadena binaria debe tener grupos de 4 bits.'] };
  }
  let decimal = '';
  const steps: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const chunk = clean.substr(i, 4);
    const val = parseInt(chunk, 2);
    if (val > 9) {
      return { decimal: 'Inválido (Dígito > 9)', valid: false, steps: [`El grupo ${chunk} no es un dígito decimal válido (0-9).`] };
    }
    decimal += val;
    steps.push(`Grupo ${chunk} (BCD 8421) = ${val}`);
  }
  return { decimal, valid: true, steps };
}

// Aiken 2421 decoding
export function decodeAiken(binaryStr: string): { decimal: string; valid: boolean; steps: string[] } {
  const clean = binaryStr.replace(/\s+/g, '');
  if (clean.length % 4 !== 0) {
    return { decimal: 'Error: Longitud debe ser múltiplo de 4', valid: false, steps: ['La cadena binaria debe tener grupos de 4 bits.'] };
  }
  const aikenRev: Record<string, number> = {
    '0000': 0, '0001': 1, '0010': 2, '0011': 3, '0100': 4,
    '1011': 5, '1100': 6, '1101': 7, '1110': 8, '1111': 9,
  };
  let decimal = '';
  const steps: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const chunk = clean.substr(i, 4);
    const val = aikenRev[chunk];
    if (val === undefined) {
      return { decimal: 'Inválido en AIKEN', valid: false, steps: [`El grupo ${chunk} no pertenece a la codificación AIKEN.`] };
    }
    decimal += val;
    steps.push(`Grupo ${chunk} (AIKEN 2421) = ${val}`);
  }
  return { decimal, valid: true, steps };
}

// Excess-3 decoding
export function decodeExcess3(binaryStr: string): { decimal: string; valid: boolean; steps: string[] } {
  const clean = binaryStr.replace(/\s+/g, '');
  if (clean.length % 4 !== 0) {
    return { decimal: 'Error: Longitud debe ser múltiplo de 4', valid: false, steps: ['La cadena binaria debe tener grupos de 4 bits.'] };
  }
  let decimal = '';
  const steps: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const chunk = clean.substr(i, 4);
    const val = parseInt(chunk, 2) - 3;
    if (val < 0 || val > 9) {
      return { decimal: 'Inválido en Exceso-3', valid: false, steps: [`El grupo ${chunk} excede los límites de Exceso-3.`] };
    }
    decimal += val;
    steps.push(`Grupo ${chunk} (Exceso-3) -> valor - 3 = ${val}`);
  }
  return { decimal, valid: true, steps };
}

// Gray code decoding
export function decodeGray(binaryStr: string): { decimal: string; valid: boolean; steps: string[] } {
  const clean = binaryStr.replace(/\s+/g, '');
  if (clean.length % 4 !== 0) {
    return { decimal: 'Error: Longitud debe ser múltiplo de 4', valid: false, steps: ['La cadena binaria debe tener grupos de 4 bits.'] };
  }
  const grayRev: Record<string, number> = {
    '0000': 0, '0001': 1, '0011': 2, '0010': 3, '0110': 4,
    '0111': 5, '0101': 6, '0100': 7, '1100': 8, '1101': 9,
  };
  let decimal = '';
  const steps: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const chunk = clean.substr(i, 4);
    const val = grayRev[chunk];
    if (val === undefined) {
      return { decimal: 'Inválido en Gray', valid: false, steps: [`El grupo ${chunk} no es válido en Gray decimal.`] };
    }
    decimal += val;
    steps.push(`Grupo ${chunk} (Gray) = ${val}`);
  }
  return { decimal, valid: true, steps };
}

// Accurate ASCII to EBCDIC mapping table
export function charToEBCDIC(ch: string): string {
  const map: Record<string, string> = {
    ' ': '40', '.': '4B', '/': '61', '+': '4E', '-': '60', ',': '6B',
    '0': 'F0', '1': 'F1', '2': 'F2', '3': 'F3', '4': 'F4',
    '5': 'F5', '6': 'F6', '7': 'F7', '8': 'F8', '9': 'F9',
    'A': 'C1', 'B': 'C2', 'C': 'C3', 'D': 'C4', 'E': 'C5',
    'F': 'C6', 'G': 'C7', 'H': 'C8', 'I': 'C9', 'J': 'D1',
    'K': 'D2', 'L': 'D3', 'M': 'D4', 'N': 'D5', 'O': 'D6',
    'P': 'D7', 'Q': 'D8', 'R': 'D9', 'S': 'E2', 'T': 'E3',
    'U': 'E4', 'V': 'E5', 'W': 'E6', 'X': 'E7', 'Y': 'E8', 'Z': 'E9',
    'a': '81', 'b': '82', 'c': '83', 'd': '84', 'e': '85',
    'f': '86', 'g': '87', 'h': '88', 'i': '89', 'j': '91',
    'k': '92', 'l': '93', 'm': '94', 'n': '95', 'o': '96',
    'p': '97', 'q': '98', 'r': '99', 's': 'A2', 't': 'A3',
    'u': 'A4', 'v': 'A5', 'w': 'A6', 'x': 'A7', 'y': 'A8', 'z': 'A9',
  };
  return map[ch] || map[ch.toUpperCase()] || 'FF';
}

// ASCII & EBCDIC Full Encoder & Decoder
export function encodeASCIIAndEBCDIC(text: string): {
  chars: { char: string; asciiBin: string; asciiHex: string; asciiOct: string; ebcdicHex: string }[];
} {
  const chars = text.split('').map((ch) => {
    const code = ch.charCodeAt(0);
    const asciiBin = code.toString(2).padStart(7, '0');
    const asciiHex = code.toString(16).toUpperCase().padStart(2, '0');
    const asciiOct = code.toString(8).padStart(3, '0');
    const ebcdicHex = charToEBCDIC(ch);
    return { char: ch, asciiBin, asciiHex, asciiOct, ebcdicHex };
  });
  return { chars };
}

// ASCII / Hex / Binary Decoder to Character
export function decodeAsciiInput(inputStr: string, format: 'hex' | 'bin' | 'oct' | 'dec'): { result: string; steps: string[] } {
  const steps: string[] = [];
  let result = '';
  const clean = inputStr.trim();

  if (format === 'hex') {
    // split by space or every 2 chars
    const chunks = clean.includes(' ') ? clean.split(/\s+/) : clean.match(/.{1,2}/g) || [];
    for (const chunk of chunks) {
      const code = parseInt(chunk, 16);
      if (!isNaN(code)) {
        const ch = String.fromCharCode(code);
        result += ch;
        steps.push(`Hex ${chunk} -> Decimal ${code} -> Carácter '${ch}'`);
      }
    }
  } else if (format === 'bin') {
    const chunks = clean.includes(' ') ? clean.split(/\s+/) : clean.match(/.{1,7}/g) || [];
    for (const chunk of chunks) {
      const code = parseInt(chunk, 2);
      if (!isNaN(code)) {
        const ch = String.fromCharCode(code);
        result += ch;
        steps.push(`Binario ${chunk} -> Decimal ${code} -> Carácter '${ch}'`);
      }
    }
  } else if (format === 'oct') {
    const chunks = clean.includes(' ') ? clean.split(/\s+/) : clean.match(/.{1,3}/g) || [];
    for (const chunk of chunks) {
      const code = parseInt(chunk, 8);
      if (!isNaN(code)) {
        const ch = String.fromCharCode(code);
        result += ch;
        steps.push(`Octal ${chunk} -> Decimal ${code} -> Carácter '${ch}'`);
      }
    }
  } else if (format === 'dec') {
    const chunks = clean.split(/[\s,]+/);
    for (const chunk of chunks) {
      const code = parseInt(chunk, 10);
      if (!isNaN(code)) {
        const ch = String.fromCharCode(code);
        result += ch;
        steps.push(`Decimal ${chunk} -> Carácter '${ch}'`);
      }
    }
  }

  return { result, steps };
}

export function encodeBCD(numStr: string): { binaryString: string; steps: { digit: string; code: string }[] } {
  const steps: { digit: string; code: string }[] = [];
  let binaryString = '';
  for (const char of numStr) {
    if (char >= '0' && char <= '9') {
      const val = parseInt(char, 10);
      const code = val.toString(2).padStart(4, '0');
      steps.push({ digit: char, code });
      binaryString += code + ' ';
    }
  }
  return { binaryString: binaryString.trim(), steps };
}

export function encodeAiken(numStr: string): { binaryString: string; steps: { digit: string; code: string }[] } {
  const aikenMap: Record<number, string> = {
    0: '0000', 1: '0001', 2: '0010', 3: '0011', 4: '0100',
    5: '1011', 6: '1100', 7: '1101', 8: '1110', 9: '1111',
  };
  const steps: { digit: string; code: string }[] = [];
  let binaryString = '';
  for (const char of numStr) {
    if (char >= '0' && char <= '9') {
      const val = parseInt(char, 10);
      const code = aikenMap[val] || '0000';
      steps.push({ digit: char, code });
      binaryString += code + ' ';
    }
  }
  return { binaryString: binaryString.trim(), steps };
}

export function encodeExcess3(numStr: string): { binaryString: string; steps: { digit: string; code: string }[] } {
  const steps: { digit: string; code: string }[] = [];
  let binaryString = '';
  for (const char of numStr) {
    if (char >= '0' && char <= '9') {
      const val = parseInt(char, 10) + 3;
      const code = val.toString(2).padStart(4, '0');
      steps.push({ digit: char, code });
      binaryString += code + ' ';
    }
  }
  return { binaryString: binaryString.trim(), steps };
}

export function encodeGray(numStr: string): { binaryString: string; steps: { digit: string; code: string }[] } {
  const grayMap: Record<number, string> = {
    0: '0000', 1: '0001', 2: '0011', 3: '0010', 4: '0110',
    5: '0111', 6: '0101', 7: '0100', 8: '1100', 9: '1101',
  };
  const steps: { digit: string; code: string }[] = [];
  let binaryString = '';
  for (const char of numStr) {
    if (char >= '0' && char <= '9') {
      const val = parseInt(char, 10);
      const code = grayMap[val] || '0000';
      steps.push({ digit: char, code });
      binaryString += code + ' ';
    }
  }
  return { binaryString: binaryString.trim(), steps };
}

// Hamming Code encoder for 4 bits of info (i=4, p=3 -> n=7)
export function encodeHamming4(infoBitsStr: string): {
  message: string;
  p0: number;
  p1: number;
  p2: number;
  steps: string[];
} {
  const bits = infoBitsStr.replace(/[^01]/g, '').padStart(4, '1101').slice(-4);
  const i3 = parseInt(bits[0]);
  const i2 = parseInt(bits[1]);
  const i1 = parseInt(bits[2]);
  const i0 = parseInt(bits[3]);

  const p0 = i0 ^ i1 ^ i3;
  const p1 = i0 ^ i2 ^ i3;
  const p2 = i1 ^ i2 ^ i3;

  const fullMsg = `${i3}${i2}${i1}${p2}${i0}${p1}${p0}`;
  const steps = [
    `Bits de información recibidos: i3=${i3}, i2=${i2}, i1=${i1}, i0=${i0}`,
    `Cálculo de p0 (controla 1, 3, 5, 7): i0(${i0}) ⊕ i1(${i1}) ⊕ i3(${i3}) = ${p0}`,
    `Cálculo de p1 (controla 2, 3, 6, 7): i0(${i0}) ⊕ i2(${i2}) ⊕ i3(${i3}) = ${p1}`,
    `Cálculo de p2 (controla 4, 5, 6, 7): i1(${i1}) ⊕ i2(${i2}) ⊕ i3(${i3}) = ${p2}`,
    `Mensaje Hamming final (posiciones 7 a 1): ${fullMsg}`,
  ];

  return { message: fullMsg, p0, p1, p2, steps };
}

// Hamming Decoder for 4 bits
export function decodeHamming4(receivedStr: string): {
  correctedMessage: string;
  errorPosition: number;
  c2: number;
  c1: number;
  c0: number;
  isCorrect: boolean;
  steps: string[];
} {
  const clean = receivedStr.replace(/[^01]/g, '').padStart(7, '0').slice(-7);
  const b7 = parseInt(clean[0]);
  const b6 = parseInt(clean[1]);
  const b5 = parseInt(clean[2]);
  const b4 = parseInt(clean[3]);
  const b3 = parseInt(clean[4]);
  const b2 = parseInt(clean[5]);
  const b1 = parseInt(clean[6]);

  const c0 = b1 ^ b3 ^ b5 ^ b7;
  const c1 = b2 ^ b3 ^ b6 ^ b7;
  const c2 = b4 ^ b5 ^ b6 ^ b7;

  const errorPos = c2 * 4 + c1 * 2 + c0;
  const isCorrect = errorPos === 0;

  let correctedClean = clean;
  const steps: string[] = [
    `Bits recibidos (7 al 1): ${clean}`,
    `c0 = ${c0}, c1 = ${c1}, c2 = ${c2}`,
    isCorrect ? 'Todos los bits de control son 0. La información es CORRECTA.' : `Error detectado en la posición ${errorPos}. Se invierte el bit.`,
  ];

  if (!isCorrect && errorPos >= 1 && errorPos <= 7) {
    const arr = clean.split('').map(Number);
    const idx = 7 - errorPos;
    arr[idx] = arr[idx] === 0 ? 1 : 0;
    correctedClean = arr.join('');
  }

  return { correctedMessage: correctedClean, errorPosition: errorPos, c2, c1, c0, isCorrect, steps };
}

// Hamming Code encoder for 8 bits of info (i=8, p=4 -> n=12)
export function encodeHamming8(infoBitsStr: string): {
  message: string;
  p3: number;
  p2: number;
  p1: number;
  p0: number;
  steps: string[];
} {
  const bits = infoBitsStr.replace(/[^01]/g, '').padStart(8, '10111001').slice(-8);
  const i7 = parseInt(bits[0]);
  const i6 = parseInt(bits[1]);
  const i5 = parseInt(bits[2]);
  const i4 = parseInt(bits[3]);
  const i3 = parseInt(bits[4]);
  const i2 = parseInt(bits[5]);
  const i1 = parseInt(bits[6]);
  const i0 = parseInt(bits[7]);

  const p0 = i0 ^ i1 ^ i3 ^ i4 ^ i6;
  const p1 = i0 ^ i2 ^ i3 ^ i5 ^ i6;
  const p2 = i1 ^ i2 ^ i3 ^ i7;
  const p3 = i4 ^ i5 ^ i6 ^ i7;

  const arr = [0, p0, p1, i0, p2, i1, i2, i3, p3, i4, i5, i6, i7];
  const fullMsg = arr.slice(1).reverse().join('');
  const steps = [
    `Bits de información (8 bits): i7=${i7}, i6=${i6}, i5=${i5}, i4=${i4}, i3=${i3}, i2=${i2}, i1=${i1}, i0=${i0}`,
    `Cálculo p0 = ${p0}, p1 = ${p1}, p2 = ${p2}, p3 = ${p3}`,
    `Mensaje Hamming 12 bits generado: ${fullMsg}`,
  ];

  return { message: fullMsg, p3, p2, p1, p0, steps };
}

// Hamming Decoder for 12-bit message
export function decodeHamming12(receivedStr: string): {
  correctedMessage: string;
  errorPosition: number;
  c3: number;
  c2: number;
  c1: number;
  c0: number;
  isCorrect: boolean;
  steps: string[];
} {
  const clean = receivedStr.replace(/[^01]/g, '').padStart(12, '0').slice(-12);
  const arr = [0, ...clean.split('').reverse().map(Number)];

  const c0 = arr[1] ^ arr[3] ^ arr[5] ^ arr[7] ^ arr[9] ^ arr[11];
  const c1 = arr[2] ^ arr[3] ^ arr[6] ^ arr[7] ^ arr[10] ^ arr[11];
  const c2 = arr[4] ^ arr[5] ^ arr[6] ^ arr[7] ^ arr[12];
  const c3 = arr[8] ^ arr[9] ^ arr[10] ^ arr[11] ^ arr[12];

  const errorPos = c3 * 8 + c2 * 4 + c1 * 2 + c0;
  const isCorrect = errorPos === 0;

  const steps = [
    `Mensaje recibido (12 bits): ${clean}`,
    `c0 = ${c0}, c1 = ${c1}, c2 = ${c2}, c3 = ${c3}`,
    isCorrect ? 'Sin errores detectados (Síndrome = 0).' : `Error detectado en la posición ${errorPos}.`,
  ];

  let correctedClean = clean;
  if (!isCorrect && errorPos >= 1 && errorPos <= 12) {
    const mutableArr = clean.split('').map(Number);
    const idx = 12 - errorPos;
    mutableArr[idx] = mutableArr[idx] === 0 ? 1 : 0;
    correctedClean = mutableArr.join('');
  }

  return { correctedMessage: correctedClean, errorPosition: errorPos, c3, c2, c1, c0, isCorrect, steps };
}

// Hamming Code encoder for 16 bits of info (i=16, p=5 -> n=21)
export function encodeHamming16(infoBitsStr: string): {
  message: string;
  parityBits: number[];
  steps: string[];
} {
  const bits = infoBitsStr.replace(/[^01]/g, '').padStart(16, '1011010010110101').slice(-16);
  const codeword = Array<number>(22).fill(0);
  let dataIndex = bits.length - 1;

  for (let position = 1; position <= 21; position++) {
    if ((position & (position - 1)) !== 0) {
      codeword[position] = Number(bits[dataIndex]);
      dataIndex--;
    }
  }

  const parityBits: number[] = [];
  for (let parityPosition = 1; parityPosition <= 16; parityPosition *= 2) {
    let parity = 0;
    for (let position = 1; position <= 21; position++) {
      if ((position & parityPosition) !== 0 && position !== parityPosition) {
        parity ^= codeword[position];
      }
    }
    codeword[parityPosition] = parity;
    parityBits.push(parity);
  }

  const message = codeword.slice(1).reverse().join('');
  const steps = [
    `Bits de información (16 bits): ${bits}`,
    ...parityBits.map((bit, index) => `Bit de paridad p${index} (posición ${2 ** index}): ${bit}`),
    `Se agregan 5 bits de paridad a las 16 posiciones de información.`,
    `Mensaje Hamming (posiciones 21 a 1): ${message}`,
  ];

  return { message, parityBits, steps };
}

// Hamming Decoder for a 21-bit message
export function decodeHamming21(receivedStr: string): {
  correctedMessage: string;
  errorPosition: number;
  syndromeBits: number[];
  isCorrect: boolean;
  steps: string[];
} {
  const clean = receivedStr.replace(/[^01]/g, '').padStart(21, '0').slice(-21);
  const codeword = [0, ...clean.split('').reverse().map(Number)];
  const syndromeBits: number[] = [];

  for (let parityPosition = 1; parityPosition <= 16; parityPosition *= 2) {
    let parity = 0;
    for (let position = 1; position <= 21; position++) {
      if ((position & parityPosition) !== 0) {
        parity ^= codeword[position];
      }
    }
    syndromeBits.push(parity);
  }

  const errorPosition = syndromeBits.reduce((position, bit, index) => position + bit * (2 ** index), 0);
  const isCorrect = errorPosition === 0;
  const corrected = clean.split('').map(Number);
  if (errorPosition >= 1 && errorPosition <= 21) {
    corrected[21 - errorPosition] ^= 1;
  }
  const correctedMessage = corrected.join('');
  const steps = [
    `Mensaje recibido (21 bits): ${clean}`,
    `Síndrome (c4 c3 c2 c1 c0): ${[...syndromeBits].reverse().join('')}`,
    isCorrect
      ? 'Todos los bits de control son 0. No se detectaron errores.'
      : errorPosition <= 21
        ? `Error detectado en la posición ${errorPosition}; se invierte ese bit.`
        : `Síndrome ${errorPosition} fuera del rango de posiciones 1 a 21; no se puede corregir.`,
  ];

  return { correctedMessage, errorPosition, syndromeBits, isCorrect, steps };
}

// Interleaved Parity Matrix Generator (Paridad Entrelazada)
export function generateInterleavedMatrix(text: string): {
  matrix: number[][];
  ph: number[];
  pv: number[];
  chars: string[];
} {
  const chars = text.split('').slice(0, 8);
  const charBits: number[][] = chars.map((ch) => {
    const code = ch.charCodeAt(0);
    const binStr = code.toString(2).padStart(7, '0');
    return binStr.split('').map(Number);
  });

  if (charBits.length === 0) {
    charBits.push([0, 1, 0, 0, 0, 0, 1]);
    chars.push('A');
  }

  const numRows = 7;
  const numCols = charBits.length;
  const matrix: number[][] = [];
  for (let r = 0; r < numRows; r++) {
    const row: number[] = [];
    for (let c = 0; c < numCols; c++) {
      row.push(charBits[c][r]);
    }
    matrix.push(row);
  }

  const ph = matrix.map((row) => row.reduce((acc, bit) => acc ^ bit, 0));
  const pv: number[] = [];
  for (let c = 0; c < numCols; c++) {
    let colSum = 0;
    for (let r = 0; r < numRows; r++) {
      colSum ^= matrix[r][c];
    }
    pv.push(colSum);
  }

  return { matrix, ph, pv, chars };
}
