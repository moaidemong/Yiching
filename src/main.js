import { createAppController } from './ui/controller.js';

const processSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('process-svg')
);
const hexagramSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('hexagram-svg')
);
const recastButton = /** @type {HTMLButtonElement} */ (
  document.getElementById('recast-button')
);
const speedSelect = /** @type {HTMLSelectElement} */ (
  document.getElementById('speed-select')
);

const controller = createAppController({
  processSvg,
  hexagramSvg,
  setStatus: () => {},
  getSpeed: () => speedSelect.value,
});

recastButton.addEventListener('click', () => {
  controller.cast();
});

window.addEventListener('load', () => {
  controller.cast();
});
