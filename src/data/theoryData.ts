import { TheorySection } from '../types';

export const theorySections: TheorySection[] = [
  {
    id: 'intro',
    title: '1. Introducción a la Codificación de la Información',
    summary: 'Conceptos fundamentales de hardware, lenguaje de comunicación, codificación, decodificación y transcodificación.',
    content: [
      'Para poder transmitir información existen dos problemas fundamentales: el HARDWARE y el LENGUAJE DE COMUNICACIÓN. Así como la comunicación oral entre humanos es posible cuando ambos conocen el mismo lenguaje, la comunicación entre computadoras exige una coordinación de códigos de caracteres.',
      'Todas las computadoras digitales actuales usan un lenguaje binario internamente. Dado que los periféricos (teclados, monitores, impresoras) están diseñados para uso humano, es necesario un código de comunicación compatible.',
      'CÓDIGO: Sistema de signos y de reglas que permite formular y comprender un mensaje.',
      'CODIFICACIÓN: Proceso de convertir un símbolo complejo en un grupo de símbolos más simples (ej. una letra en un código de 5 o 7 bits).',
      'DECODIFICACIÓN: Proceso inverso para obtener la forma primitiva a partir del mensaje codificado.',
      'TRANSCODIFICACIÓN: Cambio directo de un código digital a otro esquema de codificación digital (ej. EBCDIC a ASCII).',
    ],
    subsections: [
      {
        title: 'Concepto de Bits y Potencias de 2',
        text: 'La condición binaria posee una calidad bivaluada (0 y 1). Un BIT (binary digit) lleva la misma cantidad de información ya que la presencia de uno significa la ausencia del otro. Las combinaciones aumentan como potencias de 2: 1 bit = 2 elecciones, 2 bits = 4, n bits = 2^n elecciones. Para calcular los bits necesarios (I) para representar N informaciones se utiliza: I = Log2 N.',
      },
    ],
  },
  {
    id: 'numeric',
    title: '2. Codificación de la Información Numérica',
    summary: 'Representación de símbolos decimales mediante códigos ponderados (BCD 8421, AIKEN 2421, 8-4-2-1) y no ponderados (Exceso de 3, Gray).',
    content: [
      '¿Cuántos bits necesitamos para representar los 10 símbolos decimales (0 a 9)? I = Log2 10 = 3.162... ≅ 4 bits. Cualquier código que utilice más de 4 bits se denomina CÓDIGO REDUNDANTE.',
      'En cualquiera de los códigos numéricos, un número decimal se codifica cada dígito decimal por separado.',
    ],
    subsections: [
      {
        title: '2.1.1 Códigos Ponderados',
        text: 'Respetan para la representación de cada dígito decimal el "peso" correspondiente a cada posición binaria. Ejemplos: BCD (8, 4, 2, 1), AIKEN (2, 4, 2, 1), y 8, 4, -2, -1. Los códigos Exceso de 3, 2421 y 84-2-1 son auto-complementarios (el complemento a 9 se obtiene cambiando 0 por 1 y 1 por 0).',
      },
      {
        title: '2.1.2 Códigos no Ponderados',
        text: 'La representación es arbitraria o responde a otras características. Ejemplo fundamental: Código de GRAY (Binario Reflejado), donde de un dígito decimal al siguiente cambia siempre un solo bit por vez.',
      },
    ],
  },
  {
    id: 'non-numeric',
    title: '3. Codificación de la Información No Numérica',
    summary: 'Codificación de caracteres (ASCII, EBCDIC, Unicode), palabras, bytes y cifrado de César.',
    content: [
      'CARÁCTER: Cantidad de bits necesarios para representar los símbolos del alfabeto, cifras, puntuación y caracteres especiales.',
      'ASCII (American Standard Code for Information Interchange): Estándar de 7 bits (128 caracteres), ampliado frecuentemente a 8 bits para control de paridad.',
      'EBCDIC (Extended Binary Coded Decimal Interchange Code): Creado por IBM, utiliza 8 bits divididos en ZONA (4 bits superiores, ej. F111) y DÍGITO (4 bits inferiores con BCD). Los datos con zona no son aptos para operaciones aritméticas (requieren EMPAQUE).',
      'CIFRADO DE CÉSAR: Técnica de sustitución por desplazamiento fijo en el alfabeto (ej. ROT+3).',
    ],
  },
  {
    id: 'redundant',
    title: '4. Códigos Redundantes: Detección y Corrección de Errores',
    summary: 'Control de paridad (par e impar), paridad entrelazada (matriz PH y PV) y Código de Hamming.',
    content: [
      'Los códigos redundantes agregan bits adicionales a los datos para detectar y corregir errores inducidos por ruido en transmisiones o almacenamiento.',
      'CONTROL DE PARIDAD: Añade un bit para que el número total de unos sea par (paridad par) o impar (paridad impar). Detecta errores simples pero no dobles.',
      'PARIDAD ENTRELAZADA: Aplica paridad vertical (PV) y horizontal (PH) formando una matriz binaria. Permite detectar y corregir errores múltiples en distintas intersecciones de filas y columnas.',
      'CÓDIGO DE HAMMING: Permite detectar y corregir un único error agregando p bits de paridad según la relación 2^p ≥ i + p + 1. Los bits de paridad se ubican en las posiciones que son potencias de 2 (1, 2, 4, 8...). El receptor calcula los síndromes con operaciones XOR (⊕) para ubicar exactamente la posición del error y corregirlo.',
    ],
  },
];
