/**
 * @typedef {import('../types/cast.js').ChangeStep} ChangeStep
 * @typedef {import('../types/cast.js').Line} Line
 */

import { getHexagramMetadata } from '../logic/hexagram-metadata.js?v=20260329-2';

const SVG_NS = 'http://www.w3.org/2000/svg';
const LONG_STALK = 120;
const LINE_LENGTH = LONG_STALK / 3;
const YIN_GAP = LINE_LENGTH / 5;
const RESULT_LINE_LENGTH = LINE_LENGTH * 4;
const RESULT_YIN_GAP = RESULT_LINE_LENGTH / 5;
const HEXAGRAM_STROKE_WIDTH = 3;

function createSvgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

function clearSvg(svg) {
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
}

function appendText(svg, x, y, text, extra = {}) {
  const fontSize = (extra.fontSize ?? 14) * 2;
  const node = createSvgNode('text', {
    x,
    y,
    class: 'svg-text',
    'font-size': fontSize,
    opacity: extra.opacity ?? 1,
    'text-anchor': extra.anchor ?? 'start',
    'letter-spacing': extra.letterSpacing ?? 0,
    'dominant-baseline': extra.baseline ?? 'hanging',
  });
  node.textContent = text;
  svg.appendChild(node);
  return node;
}

function drawSegment(svg, x1, y1, x2, y2, opacity = 1) {
  svg.appendChild(
    createSvgNode('line', {
      x1,
      y1,
      x2,
      y2,
      stroke: '#ffffff',
      'stroke-width': 1,
      'vector-effect': 'non-scaling-stroke',
      opacity,
    }),
  );
}

function drawFrame(svg, x, y, width, height, opacity = 0.18) {
  svg.appendChild(
    createSvgNode('rect', {
      x,
      y,
      width,
      height,
      fill: 'none',
      stroke: '#ffffff',
      'stroke-width': 1,
      'vector-effect': 'non-scaling-stroke',
      opacity,
    }),
  );
}

function drawStalkCluster(svg, stalkCount, startX, baseY, height, width) {
  const clampedCount = Math.max(1, stalkCount);
  const visibleCount = clampedCount;
  const stepX = visibleCount === 1 ? 0 : width / (visibleCount - 1);

  for (let index = 0; index < visibleCount; index += 1) {
    const x = startX + stepX * index;
    const jitter = (index % 2 === 0 ? -1 : 1) * (index % 3);
    drawSegment(svg, x, baseY - height, x + jitter, baseY, 0.9);
  }
}

function drawRemovedStalk(svg, step, x, y, width, isActive) {
  const tilt = ((step.passIndex % 3) - 1) * 1.6 + (step.leftRemainder - step.rightRemainder) * 0.18;
  const startX = x;
  const endX = x + width;
  const startY = y - tilt / 2;
  const endY = y + tilt / 2;

  drawSegment(svg, startX, startY, endX, endY, isActive ? 0.92 : 0.48);
}

function drawStepCard(svg, step, x, y, width, height, isActive) {
  drawFrame(svg, x, y, width, height, isActive ? 0.32 : 0.12);
  appendText(svg, x + 18, y + 28, `CHANGE ${step.passIndex}`, {
    fontSize: 13,
    opacity: isActive ? 1 : 0.66,
  });

  const splitX = x + width / 2;
  const leftInset = 24;
  const rightInset = 24;
  const dividerGap = 54;
  const stalkTopInset = 74;
  const stalkBottomInset = 58;
  const leftStartX = x + leftInset;
  const rightStartX = splitX + dividerGap;
  const leftWidth = splitX - dividerGap - leftStartX;
  const rightWidth = x + width - rightInset - rightStartX;
  const clusterY = y + height - stalkBottomInset;
  const stalkHeight = height - stalkTopInset - stalkBottomInset;
  const countY = clusterY + stalkBottomInset / 2;

  drawRemovedStalk(svg, step, splitX - 44, y + 36, 88, isActive);

  drawStalkCluster(
    svg,
    step.splitLeft,
    leftStartX,
    clusterY,
    stalkHeight,
    leftWidth,
  );
  drawStalkCluster(
    svg,
    step.splitRight - step.removedFromRight,
    rightStartX,
    clusterY,
    stalkHeight,
    rightWidth,
  );

  appendText(svg, x + 28, countY, `${step.splitLeft}`, {
    fontSize: 8,
    opacity: 0.72,
    baseline: 'middle',
  });
  appendText(svg, x + width - 28, countY, `${step.splitRight}`, {
    fontSize: 8,
    anchor: 'end',
    opacity: 0.72,
    baseline: 'middle',
  });
  appendText(svg, x + width / 2, countY, `-${step.removedTotal}`, {
    fontSize: 8,
    anchor: 'middle',
    opacity: 0.82,
    baseline: 'middle',
  });
}

function drawYangLine(svg, x, y, changing) {
  drawSegment(svg, x, y, x + LINE_LENGTH, y, 1);
  if (changing) {
    drawSegment(svg, x + LINE_LENGTH / 2, y - 8, x + LINE_LENGTH / 2, y + 8, 1);
  }
}

function drawYinLine(svg, x, y, changing) {
  const leftSegment = (LINE_LENGTH - YIN_GAP) / 2;
  drawSegment(svg, x, y, x + leftSegment, y, 1);
  drawSegment(svg, x + leftSegment + YIN_GAP, y, x + LINE_LENGTH, y, 1);
  if (changing) {
    const markerX = x + LINE_LENGTH / 2;
    drawSegment(svg, markerX - 5, y - 5, markerX + 5, y + 5, 1);
    drawSegment(svg, markerX - 5, y + 5, markerX + 5, y - 5, 1);
  }
}

function drawResultYangLine(svg, x, y, changing) {
  svg.appendChild(
    createSvgNode('line', {
      x1: x,
      y1: y,
      x2: x + RESULT_LINE_LENGTH,
      y2: y,
      stroke: '#ffffff',
      'stroke-width': HEXAGRAM_STROKE_WIDTH,
      'vector-effect': 'non-scaling-stroke',
      opacity: 1,
    }),
  );
  if (changing) {
    svg.appendChild(
      createSvgNode('line', {
        x1: x + RESULT_LINE_LENGTH / 2,
        y1: y - 8,
        x2: x + RESULT_LINE_LENGTH / 2,
        y2: y + 8,
        stroke: '#ffffff',
        'stroke-width': HEXAGRAM_STROKE_WIDTH,
        'vector-effect': 'non-scaling-stroke',
        opacity: 1,
      }),
    );
  }
}

function drawResultYinLine(svg, x, y, changing) {
  const leftSegment = (RESULT_LINE_LENGTH - RESULT_YIN_GAP) / 2;
  svg.appendChild(
    createSvgNode('line', {
      x1: x,
      y1: y,
      x2: x + leftSegment,
      y2: y,
      stroke: '#ffffff',
      'stroke-width': HEXAGRAM_STROKE_WIDTH,
      'vector-effect': 'non-scaling-stroke',
      opacity: 1,
    }),
  );
  svg.appendChild(
    createSvgNode('line', {
      x1: x + leftSegment + RESULT_YIN_GAP,
      y1: y,
      x2: x + RESULT_LINE_LENGTH,
      y2: y,
      stroke: '#ffffff',
      'stroke-width': HEXAGRAM_STROKE_WIDTH,
      'vector-effect': 'non-scaling-stroke',
      opacity: 1,
    }),
  );
  if (changing) {
    const markerX = x + RESULT_LINE_LENGTH / 2;
    svg.appendChild(
      createSvgNode('line', {
        x1: markerX - 5,
        y1: y - 5,
        x2: markerX + 5,
        y2: y + 5,
        stroke: '#ffffff',
        'stroke-width': HEXAGRAM_STROKE_WIDTH,
        'vector-effect': 'non-scaling-stroke',
        opacity: 1,
      }),
    );
    svg.appendChild(
      createSvgNode('line', {
        x1: markerX - 5,
        y1: y + 5,
        x2: markerX + 5,
        y2: y - 5,
        stroke: '#ffffff',
        'stroke-width': HEXAGRAM_STROKE_WIDTH,
        'vector-effect': 'non-scaling-stroke',
        opacity: 1,
      }),
    );
  }
}

function drawHexagramLine(svg, line, x, y) {
  if (line.kind === 'yang') {
    drawResultYangLine(svg, x, y, line.changing);
    return;
  }

  drawResultYinLine(svg, x, y, line.changing);
}

/**
 * @param {SVGSVGElement} svg
 * @param {{
 *   lineIndex: number,
 *   activeStepIndex: number,
 *   currentStep: ChangeStep,
 *   steps: ChangeStep[],
 * }} state
 */
export function renderProcessScene(svg, state) {
  clearSvg(svg);

  appendText(svg, 40, 40, `LINE ${state.lineIndex + 1} / 6`, {
    fontSize: 18,
    opacity: 1,
  });
  appendText(svg, 40, 88, `STALKS ${state.currentStep.stalksBefore} -> ${state.currentStep.stalksAfter}`, {
    fontSize: 13,
    opacity: 0.72,
  });
  appendText(
    svg,
    960,
    42,
    `${state.currentStep.leftRemainder} + ${state.currentStep.rightRemainder} + 1`,
    {
      fontSize: 13,
      opacity: 0.68,
      anchor: 'end',
    },
  );

  const cardX = 40;
  const cardY = 126;
  const cardWidth = 920;
  const cardHeight = 210;
  const gap = 16;

  state.steps.forEach((step, index) => {
    drawStepCard(
      svg,
      step,
      cardX,
      cardY + index * (cardHeight + gap),
      cardWidth,
      cardHeight,
      index === state.activeStepIndex,
    );
  });
}

/**
 * @param {SVGSVGElement} svg
 * @param {{
 *   lines: Line[],
 *   finalLines?: Line[],
 *   activeLineIndex?: number,
 * }} state
 */
export function renderHexagramScene(svg, state) {
  clearSvg(svg);
  appendText(svg, 44, 32, 'HEXAGRAM', {
    fontSize: 18,
    opacity: 1,
  });
  appendText(svg, 44, 80, 'FROM BOTTOM TO TOP', {
    fontSize: 13,
    opacity: 0.68,
  });

  const leftCenterX = 250;
  const rightCenterX = 750;
  const labelGap = 20;
  const baseX = leftCenterX - RESULT_LINE_LENGTH / 2;
  const labelX = baseX - labelGap;
  const changedBaseX = rightCenterX - RESULT_LINE_LENGTH / 2;
  const baseY = 466;
  const gapY = 62;

  for (let index = 0; index < 6; index += 1) {
    const y = baseY - index * gapY;
    const line = state.lines[index];
    const opacity = line ? 1 : 0.18;

    if (line) {
      drawHexagramLine(svg, line, baseX, y);
    } else {
      drawSegment(svg, baseX, y, baseX + RESULT_LINE_LENGTH, y, opacity);
    }

    appendText(svg, labelX, y, `${index + 1}`, {
      fontSize: 12,
      anchor: 'end',
      baseline: 'middle',
      opacity: state.activeLineIndex === index ? 1 : 0.45,
    });
  }

  if (state.finalLines) {
    appendText(svg, 620, 32, 'CHANGED', {
      fontSize: 18,
      opacity: 0.9,
    });

    for (let index = 0; index < 6; index += 1) {
      const y = baseY - index * gapY;
      drawHexagramLine(svg, state.finalLines[index], changedBaseX, y);
    }
  }

  const sourceMeta = getHexagramMetadata(state.lines);
  if (sourceMeta) {
    appendText(svg, leftCenterX, 510, `#${sourceMeta.number}`, {
      fontSize: 10,
      anchor: 'middle',
      baseline: 'middle',
      opacity: 0.82,
    });
    appendText(svg, leftCenterX, 536, sourceMeta.name, {
      fontSize: 8,
      anchor: 'middle',
      baseline: 'middle',
      opacity: 0.7,
    });
  }

  const changedMeta = getHexagramMetadata(state.finalLines);
  if (changedMeta) {
    appendText(svg, rightCenterX, 510, `#${changedMeta.number}`, {
      fontSize: 10,
      anchor: 'middle',
      baseline: 'middle',
      opacity: 0.82,
    });
    appendText(svg, rightCenterX, 536, changedMeta.name, {
      fontSize: 8,
      anchor: 'middle',
      baseline: 'middle',
      opacity: 0.7,
    });
  }
}
