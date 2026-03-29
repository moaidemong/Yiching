import { renderFontSvgLine } from './render/font-svg-line-renderer.js';

const staticSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('svg-line-nanum-static')
);
const noisySvg = /** @type {SVGSVGElement} */ (
  document.getElementById('svg-line-nanum-noisy')
);
const pretendardStaticSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('svg-line-pretendard-static')
);
const pretendardNoisySvg = /** @type {SVGSVGElement} */ (
  document.getElementById('svg-line-pretendard-noisy')
);

await renderFontSvgLine(staticSvg, '안녕 판도라', {
  fontUrl: './assets/fonts/NanumBarunGothicUltraLightSubset.ttf',
  fontSize: 92,
  x: 48,
  y: 146,
  seed: 1,
  syllableProbability: 0,
  jamoProbability: 0,
});

await renderFontSvgLine(noisySvg, '안녕 판도라', {
  fontUrl: './assets/fonts/NanumBarunGothicUltraLightSubset.ttf',
  fontSize: 92,
  x: 48,
  y: 146,
  seed: 2,
  syllableProbability: 0.45,
  jamoProbability: 0.55,
  syllableTranslate: 2.8,
  jamoTranslate: 2,
  syllableRotate: 2,
  jamoRotate: 3,
});

await renderFontSvgLine(pretendardStaticSvg, '안녕 판도라', {
  fontUrl: './assets/fonts/Pretendard-ExtraLight.otf',
  fontSize: 92,
  x: 48,
  y: 146,
  seed: 3,
  syllableProbability: 0,
  jamoProbability: 0,
});

await renderFontSvgLine(pretendardNoisySvg, '안녕 판도라', {
  fontUrl: './assets/fonts/Pretendard-ExtraLight.otf',
  fontSize: 92,
  x: 48,
  y: 146,
  seed: 4,
  syllableProbability: 0.45,
  jamoProbability: 0.55,
  syllableTranslate: 2.8,
  jamoTranslate: 2,
  syllableRotate: 2,
  jamoRotate: 3,
});
