import { createAppController } from './ui/controller.js?v=20260329-3';

const app = /** @type {HTMLDivElement | null} */ (
  document.getElementById('app')
);
const launchScreen = /** @type {HTMLDivElement | null} */ (
  document.getElementById('launch-screen')
);
const startButton = /** @type {HTMLButtonElement | null} */ (
  document.getElementById('start-button')
);
const processSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('process-svg')
);
const hexagramSvg = /** @type {SVGSVGElement} */ (
  document.getElementById('hexagram-svg')
);

const controller = createAppController({
  processSvg,
  hexagramSvg,
  setStatus: () => {},
  getSpeed: () => 'normal',
});

function startExperience() {
  app?.classList.remove('app--hidden');
  launchScreen?.classList.add('launch-screen--hidden');
  controller.cast();
}

startButton?.addEventListener('click', () => {
  startExperience();
});
