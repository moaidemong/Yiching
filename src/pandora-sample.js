import { drawPandoraText } from './font/pandora.js';

const svg = /** @type {SVGSVGElement} */ (
  document.getElementById('pandora-sample-svg')
);

function line(x1, y1, x2, y2, opacity = 0.14) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  node.setAttribute('x1', String(x1));
  node.setAttribute('y1', String(y1));
  node.setAttribute('x2', String(x2));
  node.setAttribute('y2', String(y2));
  node.setAttribute('stroke', '#ffffff');
  node.setAttribute('stroke-width', '1');
  node.setAttribute('opacity', String(opacity));
  node.setAttribute('vector-effect', 'non-scaling-stroke');
  svg.appendChild(node);
}

function frame(x, y, width, height, opacity = 0.14) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  node.setAttribute('x', String(x));
  node.setAttribute('y', String(y));
  node.setAttribute('width', String(width));
  node.setAttribute('height', String(height));
  node.setAttribute('fill', 'none');
  node.setAttribute('stroke', '#ffffff');
  node.setAttribute('stroke-width', '1');
  node.setAttribute('opacity', String(opacity));
  node.setAttribute('vector-effect', 'non-scaling-stroke');
  svg.appendChild(node);
}

function section(y, title, lines, fontSize = 28, lineGap = 54) {
  frame(48, y - 40, 1504, 220 + Math.max(0, lines.length - 3) * lineGap, 0.1);
  drawPandoraText(svg, 72, y, title, { fontSize: 22, opacity: 1 });
  line(72, y + 18, 1528, y + 18, 0.12);

  lines.forEach((text, index) => {
    drawPandoraText(svg, 72, y + 72 + index * lineGap, text, {
      fontSize,
      opacity: 0.96,
    });
  });
}

function noisySection(y, title, lines, fontSize = 28, lineGap = 54) {
  frame(48, y - 40, 1504, 220 + Math.max(0, lines.length - 3) * lineGap, 0.1);
  drawPandoraText(svg, 72, y, title, { fontSize: 22, opacity: 1 });
  line(72, y + 18, 1528, y + 18, 0.12);

  lines.forEach((text, index) => {
    drawPandoraText(svg, 72, y + 72 + index * lineGap, text, {
      fontSize,
      opacity: 0.96,
      noise: 0.8,
      noiseAngle: 2.8,
      seed: 100 + index,
    });
  });
}

function render() {
  section(96, 'PANDORA / UPPERCASE', [
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ], 32);

  section(360, 'PANDORA / LOWERCASE', [
    'abcdefghijklmnopqrstuvwxyz',
  ], 32);

  section(624, 'PANDORA / DIGITS', [
    '0123456789',
  ], 34);

  section(888, 'PANDORA / PUNCTUATION', [
    '`1234567890-=',
    "~!@#$%^&*()_+",
    "[]\\{}|;:'\",./",
    '<>?',
  ], 30, 50);

  section(1210, 'PANDORA / HANGUL JAMO', [
    'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',
    'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
  ], 32, 58);

  section(1508, 'PANDORA / HANGUL SYLLABLES', [
    '가나다라마바사아자차카타파하',
    '각간갇갈감갑값갓강같갚갛',
    '판도라 산가지 괘 렌더러',
    '변화와 침묵의 디지털 의례',
  ], 30, 56);

  noisySection(1806, 'PANDORA / NOISE PREVIEW', [
    '판도라 산가지 괘 렌더러',
    '기계적으로 조합된 삐뚤빼뚤함',
  ], 30, 56);
}

render();
