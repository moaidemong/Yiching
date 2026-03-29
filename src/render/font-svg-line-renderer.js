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
const SVG_NS = 'http://www.w3.org/2000/svg';
const fontCache = new Map();

function createSvgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

function createRng(seed = Date.now()) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noiseValue(rng, amplitude) {
  return (rng() - 0.5) * 2 * amplitude;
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

function isHangulSyllable(char) {
  const code = char.charCodeAt(0);
  return code >= S_BASE && code < S_BASE + S_COUNT;
}

function pathForText(font, text, size = 100) {
  const path = font.getPath(text, 0, 0, size, { kerning: false });
  const bbox = path.getBoundingBox();
  return {
    d: path.toPathData(2),
    width: Math.max(1, bbox.x2 - bbox.x1),
    height: Math.max(1, bbox.y2 - bbox.y1),
    x1: bbox.x1,
    y1: bbox.y1,
  };
}

function appendGlyphPath(parent, font, text, box, options = {}) {
  const glyph = pathForText(font, text, 100);
  const fitScale = Math.min(box.width / glyph.width, box.height / glyph.height) * (options.fit ?? 0.9);
  const renderedWidth = glyph.width * fitScale;
  const renderedHeight = glyph.height * fitScale;
  const tx = box.x + (box.width - renderedWidth) / 2;
  const ty = box.y + (box.height - renderedHeight) / 2;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  const translateX = options.translateX ?? 0;
  const translateY = options.translateY ?? 0;
  const rotate = options.rotate ?? 0;
  const scale = options.scale ?? 1;

  const group = createSvgNode('g', {
    transform: [
      `translate(${translateX} ${translateY})`,
      rotate ? `rotate(${rotate} ${cx} ${cy})` : '',
      scale !== 1 ? `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})` : '',
    ].filter(Boolean).join(' '),
  });

  const path = createSvgNode('path', {
    d: glyph.d,
    fill: '#ffffff',
    transform: `translate(${tx} ${ty}) scale(${fitScale}) translate(${-glyph.x1} ${-glyph.y1})`,
  });

  group.appendChild(path);
  parent.appendChild(group);
  return group;
}

function jamoBoxes(parts, x, y, size) {
  const hasTail = Boolean(parts.tail);

  if (VERTICAL_VOWELS.has(parts.vowel)) {
    return {
      lead: { x, y, width: size * 0.5, height: hasTail ? size * 0.62 : size * 0.8 },
      vowel: { x: x + size * 0.52, y, width: size * 0.3, height: hasTail ? size * 0.62 : size * 0.8 },
      tail: hasTail ? { x: x + size * 0.12, y: y + size * 0.72, width: size * 0.7, height: size * 0.18 } : null,
    };
  }

  return {
    lead: { x: x + size * 0.18, y, width: size * 0.5, height: hasTail ? size * 0.38 : size * 0.44 },
    vowel: { x: x + size * 0.12, y: y + size * 0.44, width: size * 0.62, height: hasTail ? size * 0.22 : size * 0.28 },
    tail: hasTail ? { x: x + size * 0.1, y: y + size * 0.74, width: size * 0.7, height: size * 0.18 } : null,
  };
}

function shouldApply(rng, probability) {
  return rng() < probability;
}

function unitNoise(rng, enabled, options) {
  if (!enabled) {
    return { translateX: 0, translateY: 0, rotate: 0, scale: 1 };
  }

  return {
    translateX: noiseValue(rng, options.translate),
    translateY: noiseValue(rng, options.translate),
    rotate: noiseValue(rng, options.rotate),
    scale: 1 + noiseValue(rng, options.scale),
  };
}

export async function loadSvgLineFont(fontUrl) {
  if (fontCache.has(fontUrl)) {
    return fontCache.get(fontUrl);
  }

  if (!window.opentype) {
    throw new Error('opentype.js is not loaded');
  }

  const font = await new Promise((resolve, reject) => {
    window.opentype.load(fontUrl, (error, font) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(font);
    });
  });

  fontCache.set(fontUrl, font);
  return font;
}

export async function renderFontSvgLine(svg, text, options = {}) {
  const font = await loadSvgLineFont(
    options.fontUrl ?? './assets/fonts/NanumSquareAcR.ttf',
  );

  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }

  const group = createSvgNode('g', {
    'data-renderer': 'font-svg-line',
  });
  svg.appendChild(group);

  const fontSize = options.fontSize ?? 72;
  const startX = options.x ?? 40;
  const baselineY = options.y ?? 120;
  const charAdvance = fontSize * 0.92;
  const spaceAdvance = fontSize * 0.42;
  const rng = createRng(options.seed ?? Date.now());
  let cursorX = startX;

  const noise = {
    syllableProbability: options.syllableProbability ?? 0.34,
    syllableTranslate: options.syllableTranslate ?? fontSize * 0.04,
    syllableRotate: options.syllableRotate ?? 2.4,
    syllableScale: options.syllableScale ?? 0.04,
    jamoProbability: options.jamoProbability ?? 0.46,
    jamoTranslate: options.jamoTranslate ?? fontSize * 0.03,
    jamoRotate: options.jamoRotate ?? 2.8,
    jamoScale: options.jamoScale ?? 0.05,
  };

  for (const char of Array.from(text)) {
    if (char === ' ') {
      cursorX += spaceAdvance;
      continue;
    }

    if (!isHangulSyllable(char)) {
      appendGlyphPath(group, font, char, {
        x: cursorX,
        y: baselineY - fontSize,
        width: font.getAdvanceWidth(char, fontSize) || charAdvance,
        height: fontSize,
      });
      cursorX += font.getAdvanceWidth(char, fontSize) || charAdvance * 0.7;
      continue;
    }

    const syllableGroup = createSvgNode('g', {
      'data-unit': 'syllable',
      'data-char': char,
    });
    group.appendChild(syllableGroup);

    const syllableNoise = unitNoise(
      rng,
      shouldApply(rng, noise.syllableProbability),
      {
        translate: noise.syllableTranslate,
        rotate: noise.syllableRotate,
        scale: noise.syllableScale,
      },
    );

    const size = fontSize;
    const x = cursorX + syllableNoise.translateX;
    const y = baselineY - fontSize + syllableNoise.translateY;
    const centerX = x + size / 2;
    const centerY = y + size / 2;

    syllableGroup.setAttribute(
      'transform',
      [
        syllableNoise.rotate
          ? `rotate(${syllableNoise.rotate} ${centerX} ${centerY})`
          : '',
        syllableNoise.scale !== 1
          ? `translate(${centerX} ${centerY}) scale(${syllableNoise.scale}) translate(${-centerX} ${-centerY})`
          : '',
      ].filter(Boolean).join(' '),
    );

    const parts = decomposeHangul(char);
    const boxes = jamoBoxes(parts, x, y, size);
    const jamoItems = [
      { text: parts.lead, box: boxes.lead },
      { text: parts.vowel, box: boxes.vowel },
      ...(boxes.tail ? [{ text: parts.tail, box: boxes.tail }] : []),
    ];

    for (const item of jamoItems) {
      const jamoNoise = unitNoise(
        rng,
        shouldApply(rng, noise.jamoProbability),
        {
          translate: noise.jamoTranslate,
          rotate: noise.jamoRotate,
          scale: noise.jamoScale,
        },
      );

      const jamoGroup = createSvgNode('g', {
        'data-unit': 'jamo',
        'data-jamo': item.text,
      });
      syllableGroup.appendChild(jamoGroup);

      appendGlyphPath(jamoGroup, font, item.text, item.box, {
        fit: 0.92,
        translateX: jamoNoise.translateX,
        translateY: jamoNoise.translateY,
        rotate: jamoNoise.rotate,
        scale: jamoNoise.scale,
      });
    }

    cursorX += charAdvance;
  }

  return group;
}
