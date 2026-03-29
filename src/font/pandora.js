const SVG_NS = 'http://www.w3.org/2000/svg';

const ASCII_WIDTH = 10;
const ASCII_HEIGHT = 14;
const ASCII_SPACING = 4;

const HANGUL_WIDTH = 18;
const HANGUL_HEIGHT = 18;
const HANGUL_SPACING = 4;

const S_BASE = 0xac00;
const L_COUNT = 19;
const V_COUNT = 21;
const T_COUNT = 28;
const N_COUNT = V_COUNT * T_COUNT;
const S_COUNT = L_COUNT * N_COUNT;

const LEADS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const VOWELS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ',
  'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
];

const TAILS = [
  '',
  'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ',
  'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ',
  'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const VERTICAL_VOWELS = new Set(['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅣ']);
const CONSONANT_SET = new Set([...LEADS, ...TAILS.filter(Boolean)]);
const VOWEL_SET = new Set(VOWELS);

const ASCII_GLYPHS = {
  ' ': [],
  '!': [[5, 0, 5, 10], [5, 13, 5, 14]],
  '"': [[3, 0, 3, 5], [7, 0, 7, 5]],
  '#': [[3, 0, 3, 14], [7, 0, 7, 14], [0, 4, 10, 4], [0, 10, 10, 10]],
  '$': [[8, 1, 2, 1], [2, 1, 2, 6], [2, 6, 8, 6], [8, 6, 8, 13], [8, 13, 2, 13], [5, 0, 5, 14]],
  '%': [[0, 14, 10, 0], [2, 3, 4, 3], [2, 3, 2, 5], [2, 5, 4, 5], [4, 5, 4, 3], [6, 9, 8, 9], [6, 9, 6, 11], [6, 11, 8, 11], [8, 11, 8, 9]],
  '&': [[9, 11, 4, 14], [4, 14, 1, 11], [1, 11, 1, 8], [1, 8, 6, 3], [6, 3, 6, 0], [6, 0, 3, 0], [3, 0, 1, 2], [1, 2, 9, 14], [5, 8, 10, 8]],
  '\'': [[5, 0, 5, 5]],
  '(': [[7, 0, 4, 3], [4, 3, 3, 7], [3, 7, 4, 11], [4, 11, 7, 14]],
  ')': [[3, 0, 6, 3], [6, 3, 7, 7], [7, 7, 6, 11], [6, 11, 3, 14]],
  '*': [[5, 1, 5, 13], [1, 3, 9, 11], [1, 11, 9, 3], [1, 7, 9, 7]],
  '+': [[5, 2, 5, 12], [0, 7, 10, 7]],
  ',': [[5, 12, 4, 15], [4, 15, 2, 17]],
  '-': [[0, 7, 10, 7]],
  '.': [[5, 13, 5, 14]],
  '/': [[0, 14, 10, 0]],
  '0': [[0, 0, 10, 0], [10, 0, 10, 14], [10, 14, 0, 14], [0, 14, 0, 0], [0, 14, 10, 0]],
  '1': [[5, 0, 5, 14], [3, 2, 5, 0], [3, 14, 7, 14]],
  '2': [[0, 1, 3, 0], [3, 0, 10, 0], [10, 0, 10, 6], [10, 6, 0, 14], [0, 14, 10, 14]],
  '3': [[0, 0, 10, 0], [10, 0, 10, 14], [0, 7, 10, 7], [0, 14, 10, 14]],
  '4': [[0, 0, 0, 7], [0, 7, 10, 7], [10, 0, 10, 14]],
  '5': [[10, 0, 0, 0], [0, 0, 0, 7], [0, 7, 10, 7], [10, 7, 10, 14], [10, 14, 0, 14]],
  '6': [[10, 0, 0, 7], [0, 7, 0, 14], [0, 14, 10, 14], [10, 14, 10, 7], [10, 7, 0, 7]],
  '7': [[0, 0, 10, 0], [10, 0, 4, 14]],
  '8': [[0, 0, 10, 0], [10, 0, 10, 14], [10, 14, 0, 14], [0, 14, 0, 0], [0, 7, 10, 7]],
  '9': [[10, 7, 0, 7], [0, 7, 0, 0], [0, 0, 10, 0], [10, 0, 10, 14], [10, 14, 0, 14]],
  ':': [[5, 4, 5, 5], [5, 10, 5, 11]],
  ';': [[5, 4, 5, 5], [5, 10, 4, 13], [4, 13, 2, 15]],
  '<': [[8, 1, 2, 7], [2, 7, 8, 13]],
  '=': [[0, 5, 10, 5], [0, 9, 10, 9]],
  '>': [[2, 1, 8, 7], [8, 7, 2, 13]],
  '?': [[0, 2, 3, 0], [3, 0, 9, 0], [9, 0, 9, 5], [9, 5, 5, 8], [5, 8, 5, 10], [5, 13, 5, 14]],
  '@': [[8, 12, 4, 14], [4, 14, 1, 11], [1, 11, 1, 3], [1, 3, 4, 0], [4, 0, 9, 0], [9, 0, 9, 10], [9, 10, 6, 10], [6, 10, 6, 4], [6, 4, 9, 4]],
  A: [[0, 14, 5, 0], [5, 0, 10, 14], [2, 8, 8, 8]],
  B: [[0, 0, 0, 14], [0, 0, 8, 0], [8, 0, 10, 2], [10, 2, 10, 5], [10, 5, 8, 7], [8, 7, 0, 7], [8, 7, 10, 9], [10, 9, 10, 12], [10, 12, 8, 14], [8, 14, 0, 14]],
  C: [[10, 0, 0, 0], [0, 0, 0, 14], [0, 14, 10, 14]],
  D: [[0, 0, 0, 14], [0, 0, 8, 0], [8, 0, 10, 2], [10, 2, 10, 12], [10, 12, 8, 14], [8, 14, 0, 14]],
  E: [[10, 0, 0, 0], [0, 0, 0, 14], [0, 7, 8, 7], [0, 14, 10, 14]],
  F: [[0, 0, 0, 14], [0, 0, 10, 0], [0, 7, 8, 7]],
  G: [[10, 0, 0, 0], [0, 0, 0, 14], [0, 14, 10, 14], [10, 14, 10, 8], [10, 8, 6, 8]],
  H: [[0, 0, 0, 14], [10, 0, 10, 14], [0, 7, 10, 7]],
  I: [[0, 0, 10, 0], [5, 0, 5, 14], [0, 14, 10, 14]],
  J: [[10, 0, 10, 12], [10, 12, 7, 14], [7, 14, 2, 14], [2, 14, 0, 12]],
  K: [[0, 0, 0, 14], [10, 0, 0, 8], [0, 8, 10, 14]],
  L: [[0, 0, 0, 14], [0, 14, 10, 14]],
  M: [[0, 14, 0, 0], [0, 0, 5, 6], [5, 6, 10, 0], [10, 0, 10, 14]],
  N: [[0, 14, 0, 0], [0, 0, 10, 14], [10, 14, 10, 0]],
  O: [[0, 0, 10, 0], [10, 0, 10, 14], [10, 14, 0, 14], [0, 14, 0, 0]],
  P: [[0, 14, 0, 0], [0, 0, 10, 0], [10, 0, 10, 7], [10, 7, 0, 7]],
  Q: [[0, 0, 10, 0], [10, 0, 10, 14], [10, 14, 0, 14], [0, 14, 0, 0], [6, 10, 10, 14]],
  R: [[0, 14, 0, 0], [0, 0, 10, 0], [10, 0, 10, 7], [10, 7, 0, 7], [0, 7, 10, 14]],
  S: [[10, 0, 0, 0], [0, 0, 0, 7], [0, 7, 10, 7], [10, 7, 10, 14], [10, 14, 0, 14]],
  T: [[0, 0, 10, 0], [5, 0, 5, 14]],
  U: [[0, 0, 0, 14], [0, 14, 10, 14], [10, 14, 10, 0]],
  V: [[0, 0, 5, 14], [5, 14, 10, 0]],
  W: [[0, 0, 2, 14], [2, 14, 5, 6], [5, 6, 8, 14], [8, 14, 10, 0]],
  X: [[0, 0, 10, 14], [10, 0, 0, 14]],
  Y: [[0, 0, 5, 7], [10, 0, 5, 7], [5, 7, 5, 14]],
  Z: [[0, 0, 10, 0], [10, 0, 0, 14], [0, 14, 10, 14]],
  '[': [[8, 0, 3, 0], [3, 0, 3, 14], [3, 14, 8, 14]],
  '\\': [[0, 0, 10, 14]],
  ']': [[2, 0, 7, 0], [7, 0, 7, 14], [7, 14, 2, 14]],
  '^': [[1, 6, 5, 0], [5, 0, 9, 6]],
  _: [[0, 14, 10, 14]],
  '`': [[4, 0, 6, 3]],
  '{': [[8, 0, 6, 0], [6, 0, 5, 3], [5, 3, 5, 6], [5, 6, 3, 7], [3, 7, 5, 8], [5, 8, 5, 11], [5, 11, 6, 14], [6, 14, 8, 14]],
  '|': [[5, 0, 5, 14]],
  '}': [[2, 0, 4, 0], [4, 0, 5, 3], [5, 3, 5, 6], [5, 6, 7, 7], [7, 7, 5, 8], [5, 8, 5, 11], [5, 11, 4, 14], [4, 14, 2, 14]],
  '~': [[0, 9, 2, 7], [2, 7, 5, 9], [5, 9, 8, 11], [8, 11, 10, 9]],
};

function createSvgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

function transformSegments(segments, box) {
  const snap = (value) => Math.round(value * 2) / 2;
  return segments.map(([x1, y1, x2, y2]) => [
    snap(box.x + x1 * box.width / 10),
    snap(box.y + y1 * box.height / 10),
    snap(box.x + x2 * box.width / 10),
    snap(box.y + y2 * box.height / 10),
  ]);
}

function mergeSegments(...sets) {
  return sets.flat().filter(Boolean);
}

function getAsciiSegments(char) {
  if (ASCII_GLYPHS[char]) {
    return ASCII_GLYPHS[char];
  }

  if (/[a-z]/.test(char)) {
    return ASCII_GLYPHS[char.toUpperCase()] ?? [];
  }

  return [];
}

function getConsonantSegments(jamo) {
  const shapes = {
    'ㄱ': [[1, 1, 9, 1], [9, 1, 9, 9]],
    'ㄲ': [[1, 1, 4, 1], [4, 1, 4, 9], [6, 1, 9, 1], [9, 1, 9, 9]],
    'ㄴ': [[1, 1, 1, 9], [1, 9, 9, 9]],
    'ㄷ': [[1, 1, 9, 1], [1, 1, 1, 9], [1, 9, 9, 9]],
    'ㄸ': [[1, 1, 4, 1], [1, 1, 1, 9], [1, 9, 4, 9], [6, 1, 9, 1], [6, 1, 6, 9], [6, 9, 9, 9]],
    'ㄹ': [[1, 1, 9, 1], [1, 1, 1, 4], [1, 4, 7, 4], [7, 4, 7, 6], [7, 6, 1, 6], [1, 6, 1, 9], [1, 9, 9, 9]],
    'ㅁ': [[1, 1, 9, 1], [9, 1, 9, 9], [9, 9, 1, 9], [1, 9, 1, 1]],
    'ㅂ': [[1, 1, 9, 1], [1, 1, 1, 9], [9, 1, 9, 9], [1, 5, 9, 5], [1, 9, 9, 9]],
    'ㅃ': [[1, 1, 4, 1], [1, 1, 1, 9], [4, 1, 4, 9], [1, 5, 4, 5], [1, 9, 4, 9], [6, 1, 9, 1], [6, 1, 6, 9], [9, 1, 9, 9], [6, 5, 9, 5], [6, 9, 9, 9]],
    'ㅅ': [[2, 2, 5, 8], [8, 2, 5, 8]],
    'ㅆ': [[1.5, 2, 4.2, 8], [5.8, 2, 8.5, 8]],
    'ㅇ': [[2, 2, 8, 2], [8, 2, 8, 8], [8, 8, 2, 8], [2, 8, 2, 2]],
    'ㅈ': [[1, 2, 9, 2], [2, 4, 5, 8], [8, 4, 5, 8]],
    'ㅉ': [[1, 1, 4, 1], [6, 1, 9, 1], [1, 3, 4, 8], [6, 3, 9, 8]],
    'ㅊ': [[3, 0, 7, 0], [1, 3, 9, 3], [2, 5, 5, 8], [8, 5, 5, 8]],
    'ㅋ': [[1, 1, 9, 1], [9, 1, 9, 9], [4, 5, 9, 5]],
    'ㅌ': [[1, 1, 9, 1], [1, 1, 1, 9], [1, 5, 9, 5], [1, 9, 9, 9]],
    'ㅍ': [[1, 1, 9, 1], [1, 1, 1, 9], [9, 1, 9, 9], [1, 4, 9, 4], [1, 9, 9, 9]],
    'ㅎ': [[3, 1, 7, 1], [2, 4, 8, 4], [8, 4, 8, 9], [8, 9, 2, 9], [2, 9, 2, 4]],
  };

  return shapes[jamo] ?? [];
}

function getVerticalVowelSegments(jamo) {
  const base = {
    'ㅏ': [[4, 0, 4, 10], [4, 5, 8, 5]],
    'ㅑ': [[4, 0, 4, 10], [4, 3, 8, 3], [4, 7, 8, 7]],
    'ㅓ': [[6, 0, 6, 10], [2, 5, 6, 5]],
    'ㅕ': [[6, 0, 6, 10], [2, 3, 6, 3], [2, 7, 6, 7]],
    'ㅣ': [[5, 0, 5, 10]],
  };

  if (base[jamo]) {
    return base[jamo];
  }

  if (jamo === 'ㅐ') {
    return mergeSegments(base['ㅏ'], [[7, 0, 7, 10]]);
  }
  if (jamo === 'ㅒ') {
    return mergeSegments(base['ㅑ'], [[7, 0, 7, 10]]);
  }
  if (jamo === 'ㅔ') {
    return mergeSegments(base['ㅓ'], [[3, 0, 3, 10]]);
  }
  if (jamo === 'ㅖ') {
    return mergeSegments(base['ㅕ'], [[3, 0, 3, 10]]);
  }

  return [];
}

function getHorizontalVowelSegments(jamo) {
  const base = {
    'ㅗ': [[1, 7, 9, 7], [5, 2, 5, 7]],
    'ㅛ': [[1, 7, 9, 7], [3.5, 2, 3.5, 7], [6.5, 2, 6.5, 7]],
    'ㅜ': [[1, 3, 9, 3], [5, 3, 5, 8]],
    'ㅠ': [[1, 3, 9, 3], [3.5, 3, 3.5, 8], [6.5, 3, 6.5, 8]],
    'ㅡ': [[1, 5, 9, 5]],
  };

  if (base[jamo]) {
    return base[jamo];
  }

  if (jamo === 'ㅘ') {
    return mergeSegments(base['ㅗ'], [[8, 4, 8, 10], [8, 7, 10, 7]]);
  }
  if (jamo === 'ㅙ') {
    return mergeSegments(base['ㅘ'], [[10, 4, 10, 10]]);
  }
  if (jamo === 'ㅚ') {
    return mergeSegments(base['ㅗ'], [[9, 4, 9, 10]]);
  }
  if (jamo === 'ㅝ') {
    return mergeSegments(base['ㅜ'], [[2, 0, 2, 6], [0, 3, 2, 3]]);
  }
  if (jamo === 'ㅞ') {
    return mergeSegments(base['ㅝ'], [[4, 0, 4, 6]]);
  }
  if (jamo === 'ㅟ') {
    return mergeSegments(base['ㅜ'], [[8, 0, 8, 6]]);
  }
  if (jamo === 'ㅢ') {
    return mergeSegments(base['ㅡ'], [[8, 0, 8, 10]]);
  }

  return [];
}

function getFinalConsonantSegments(jamo) {
  const compound = {
    'ㄳ': ['ㄱ', 'ㅅ'],
    'ㄵ': ['ㄴ', 'ㅈ'],
    'ㄶ': ['ㄴ', 'ㅎ'],
    'ㄺ': ['ㄹ', 'ㄱ'],
    'ㄻ': ['ㄹ', 'ㅁ'],
    'ㄼ': ['ㄹ', 'ㅂ'],
    'ㄽ': ['ㄹ', 'ㅅ'],
    'ㄾ': ['ㄹ', 'ㅌ'],
    'ㄿ': ['ㄹ', 'ㅍ'],
    'ㅀ': ['ㄹ', 'ㅎ'],
    'ㅄ': ['ㅂ', 'ㅅ'],
  };

  if (compound[jamo]) {
    const [left, right] = compound[jamo];
    return mergeSegments(
      transformSegments(getConsonantSegments(left), { x: 0, y: 0, width: 5, height: 10 }),
      transformSegments(getConsonantSegments(right), { x: 5, y: 0, width: 5, height: 10 }),
    );
  }

  return getConsonantSegments(jamo);
}

function decomposeHangul(char) {
  const code = char.charCodeAt(0);
  const offset = code - S_BASE;
  if (offset < 0 || offset >= S_COUNT) {
    return null;
  }

  const leadIndex = Math.floor(offset / N_COUNT);
  const vowelIndex = Math.floor((offset % N_COUNT) / T_COUNT);
  const tailIndex = offset % T_COUNT;

  return {
    lead: LEADS[leadIndex],
    vowel: VOWELS[vowelIndex],
    tail: TAILS[tailIndex],
  };
}

function getHangulSegments(char) {
  const parts = decomposeHangul(char);
  if (!parts) {
    return [];
  }

  const hasFinal = Boolean(parts.tail);
  if (VERTICAL_VOWELS.has(parts.vowel)) {
    const leadBox = { x: 1, y: 1, width: 7, height: hasFinal ? 9 : 11 };
    const vowelBox = { x: 10, y: 1, width: 5, height: hasFinal ? 9 : 11 };
    const tailBox = { x: 2, y: 13, width: 12, height: 3 };

    return mergeSegments(
      transformSegments(getConsonantSegments(parts.lead), leadBox),
      transformSegments(getVerticalVowelSegments(parts.vowel), vowelBox),
      hasFinal ? transformSegments(getFinalConsonantSegments(parts.tail), tailBox) : [],
    );
  }

  const leadBox = { x: 3, y: 1, width: 10, height: hasFinal ? 7 : 8 };
  const vowelBox = { x: 3, y: hasFinal ? 9 : 10, width: 10, height: 5 };
  const tailBox = { x: 2, y: 14, width: 12, height: 3 };

  return mergeSegments(
    transformSegments(getConsonantSegments(parts.lead), leadBox),
    transformSegments(getHorizontalVowelSegments(parts.vowel), vowelBox),
    hasFinal ? transformSegments(getFinalConsonantSegments(parts.tail), tailBox) : [],
  );
}

function isHangulSyllable(char) {
  const code = char.charCodeAt(0);
  return code >= S_BASE && code < S_BASE + S_COUNT;
}

function isHangulJamo(char) {
  return CONSONANT_SET.has(char) || VOWEL_SET.has(char);
}

function getAdvance(char) {
  if (isHangulSyllable(char) || isHangulJamo(char)) {
    return HANGUL_WIDTH + HANGUL_SPACING;
  }
  return ASCII_WIDTH + ASCII_SPACING;
}

function createNoise(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashText(text) {
  let hash = 2166136261;
  for (const char of Array.from(text)) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getSegments(char) {
  if (isHangulSyllable(char)) {
    return {
      width: HANGUL_WIDTH,
      height: HANGUL_HEIGHT,
      segments: getHangulSegments(char),
    };
  }

  if (isHangulJamo(char)) {
    if (CONSONANT_SET.has(char)) {
      return {
        width: HANGUL_WIDTH,
        height: HANGUL_HEIGHT,
        segments: transformSegments(getConsonantSegments(char) || getFinalConsonantSegments(char), {
          x: 3,
          y: 3,
          width: 12,
          height: 12,
        }),
      };
    }

    const vowelSegments = VERTICAL_VOWELS.has(char)
      ? getVerticalVowelSegments(char)
      : getHorizontalVowelSegments(char);

    return {
      width: HANGUL_WIDTH,
      height: HANGUL_HEIGHT,
      segments: transformSegments(vowelSegments, {
        x: 3,
        y: 3,
        width: 12,
        height: 12,
      }),
    };
  }

  return {
    width: ASCII_WIDTH,
    height: ASCII_HEIGHT,
    segments: getAsciiSegments(char),
  };
}

export function measurePandoraText(text, size = 16) {
  const chars = Array.from(text);
  if (chars.length === 0) {
    return 0;
  }

  const scale = size / HANGUL_HEIGHT;
  return chars.reduce((sum, char, index) => {
    const advance = getAdvance(char) * scale;
    return sum + advance - (index === chars.length - 1 ? ((isHangulSyllable(char) || isHangulJamo(char)) ? HANGUL_SPACING : ASCII_SPACING) * scale : 0);
  }, 0);
}

export function drawPandoraText(svg, x, y, text, options = {}) {
  const size = options.fontSize ?? 16;
  const opacity = options.opacity ?? 1;
  const anchor = options.anchor ?? 'start';
  const scale = size / HANGUL_HEIGHT;
  const noise = options.noise ?? 0;
  const noiseAngle = options.noiseAngle ?? 0;
  const rng = createNoise((options.seed ?? 1) ^ hashText(text));
  const width = measurePandoraText(text, size);
  let cursorX = x;

  if (anchor === 'end') {
    cursorX -= width;
  } else if (anchor === 'middle') {
    cursorX -= width / 2;
  }

  const topY = y - size;
  const group = createSvgNode('g', {
    opacity,
    stroke: '#ffffff',
    'stroke-width': 1,
    fill: 'none',
    'vector-effect': 'non-scaling-stroke',
    'stroke-linecap': 'butt',
    'stroke-linejoin': 'miter',
    'data-font': 'pandora',
  });

  for (const char of Array.from(text)) {
    const glyph = getSegments(char);
    const verticalOffset = (HANGUL_HEIGHT - glyph.height) * scale;
    const glyphOffsetX = noise ? (rng() - 0.5) * noise * scale : 0;
    const glyphOffsetY = noise ? (rng() - 0.5) * noise * scale : 0;
    const glyphScale = 1 + (noise ? (rng() - 0.5) * 0.04 : 0);
    const glyphRotation = noiseAngle ? (rng() - 0.5) * noiseAngle : 0;
    const centerX = cursorX + (glyph.width * scale) / 2;
    const centerY = topY + verticalOffset + (glyph.height * scale) / 2;

    for (const [x1, y1, x2, y2] of glyph.segments) {
      let px1 = cursorX + x1 * scale * glyphScale + glyphOffsetX;
      let py1 = topY + verticalOffset + y1 * scale * glyphScale + glyphOffsetY;
      let px2 = cursorX + x2 * scale * glyphScale + glyphOffsetX;
      let py2 = topY + verticalOffset + y2 * scale * glyphScale + glyphOffsetY;

      if (glyphRotation) {
        const radians = glyphRotation * (Math.PI / 180);
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        const dx1 = px1 - centerX;
        const dy1 = py1 - centerY;
        const dx2 = px2 - centerX;
        const dy2 = py2 - centerY;
        px1 = centerX + dx1 * cos - dy1 * sin;
        py1 = centerY + dx1 * sin + dy1 * cos;
        px2 = centerX + dx2 * cos - dy2 * sin;
        py2 = centerY + dx2 * sin + dy2 * cos;
      }

      group.appendChild(
        createSvgNode('line', {
          x1: px1,
          y1: py1,
          x2: px2,
          y2: py2,
        }),
      );
    }

    cursorX += getAdvance(char) * scale;
  }

  svg.appendChild(group);
  return group;
}
