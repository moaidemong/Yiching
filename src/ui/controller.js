import { castHexagram, toChangedLine } from '../logic/yarrow.js?v=20260329-2';
import { createSystemRng } from '../logic/rng.js?v=20260329-2';
import {
  renderHexagramScene,
  renderProcessScene,
} from '../render/scene.js?v=20260329-2';

const SPEEDS = {
  slow: 1150,
  normal: 680,
  fast: 340,
};

function sleep(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function createAppController(options) {
  const rng = options.rng ?? createSystemRng();
  let runToken = 0;

  async function cast() {
    runToken += 1;
    const token = runToken;
    const speed = SPEEDS[options.getSpeed()] ?? SPEEDS.normal;
    const castResult = castHexagram(rng);
    /** @type {import('../types/cast.js').Line[]} */
    const committedLines = [];

    renderHexagramScene(options.hexagramSvg, {
      lines: committedLines,
      activeLineIndex: 0,
    });

    for (const lineCast of castResult.lineCasts) {
      for (let stepIndex = 0; stepIndex < lineCast.steps.length; stepIndex += 1) {
        if (token !== runToken) {
          return;
        }

        const currentStep = lineCast.steps[stepIndex];
        options.setStatus(
          `효 ${lineCast.lineIndex + 1}/6 · ${currentStep.passIndex}변 진행 중`,
        );

        renderProcessScene(options.processSvg, {
          lineIndex: lineCast.lineIndex,
          activeStepIndex: stepIndex,
          currentStep,
          steps: lineCast.steps,
        });

        renderHexagramScene(options.hexagramSvg, {
          lines: committedLines,
          activeLineIndex: lineCast.lineIndex,
        });

        await sleep(speed);
      }

      if (token !== runToken) {
        return;
      }

      committedLines.push(lineCast.result);
      options.setStatus(
        `효 ${lineCast.lineIndex + 1}/6 확정 · 값 ${lineCast.result.value}`,
      );

      renderHexagramScene(options.hexagramSvg, {
        lines: committedLines,
        activeLineIndex: lineCast.lineIndex,
      });

      await sleep(speed * 0.65);
    }

    if (token !== runToken) {
      return;
    }

    options.setStatus('괘 완성');

    renderHexagramScene(options.hexagramSvg, {
      lines: committedLines,
      finalLines: committedLines.map(toChangedLine),
    });

    const lastLineCast = castResult.lineCasts[castResult.lineCasts.length - 1];
    renderProcessScene(options.processSvg, {
      lineIndex: lastLineCast.lineIndex,
      activeStepIndex: lastLineCast.steps.length - 1,
      currentStep: lastLineCast.steps[lastLineCast.steps.length - 1],
      steps: lastLineCast.steps,
    });
  }

  return {
    cast,
  };
}
