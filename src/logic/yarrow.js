/**
 * @typedef {import('../types/cast.js').ChangeStep} ChangeStep
 * @typedef {import('../types/cast.js').HexagramCast} HexagramCast
 * @typedef {import('../types/cast.js').Line} Line
 * @typedef {import('../types/cast.js').LineCast} LineCast
 */

function getRemainderGroup(value) {
  const remainder = value % 4;
  return remainder === 0 ? 4 : remainder;
}

function deriveLine(value) {
  if (value === 6) {
    return { value, kind: 'yin', changing: true };
  }

  if (value === 7) {
    return { value, kind: 'yang', changing: false };
  }

  if (value === 8) {
    return { value, kind: 'yin', changing: false };
  }

  return { value, kind: 'yang', changing: true };
}

function sampleCenteredSplit(stalks, rng) {
  const span = stalks - 1;
  const centered = (rng() + rng() + rng() + rng()) / 4;
  return Math.min(span, Math.max(1, Math.floor(centered * span) + 1));
}

/**
 * One line is created from 49 active stalks through three successive changes.
 * Each change removes one stalk from the right pile and then counts both piles by fours.
 *
 * @param {() => number} rng
 * @returns {LineCast}
 */
export function castLine(rng) {
  /** @type {ChangeStep[]} */
  const steps = [];
  let stalks = 49;

  for (let passIndex = 1; passIndex <= 3; passIndex += 1) {
    const splitLeft = sampleCenteredSplit(stalks, rng);
    const splitRight = stalks - splitLeft;
    const removedFromRight = 1;
    const adjustedRight = splitRight - removedFromRight;
    const leftRemainder = getRemainderGroup(splitLeft);
    const rightRemainder = getRemainderGroup(adjustedRight);
    const removedTotal =
      removedFromRight + leftRemainder + rightRemainder;
    const stalksAfter = stalks - removedTotal;

    steps.push({
      passIndex,
      stalksBefore: stalks,
      splitLeft,
      splitRight,
      removedFromRight,
      leftRemainder,
      rightRemainder,
      removedTotal,
      stalksAfter,
    });

    stalks = stalksAfter;
  }

  return {
    lineIndex: 0,
    steps,
    result: deriveLine(/** @type {6 | 7 | 8 | 9} */ (stalks / 4)),
  };
}

/**
 * @param {() => number} rng
 * @returns {HexagramCast}
 */
export function castHexagram(rng) {
  /** @type {LineCast[]} */
  const lineCasts = [];

  for (let lineIndex = 0; lineIndex < 6; lineIndex += 1) {
    const lineCast = castLine(rng);
    lineCast.lineIndex = lineIndex;
    lineCasts.push(lineCast);
  }

  return {
    lines: lineCasts.map((lineCast) => lineCast.result),
    lineCasts,
  };
}

/**
 * @param {Line} line
 * @returns {Line}
 */
export function toChangedLine(line) {
  if (!line.changing) {
    return line;
  }

  if (line.value === 6) {
    return { value: 7, kind: 'yang', changing: false };
  }

  return { value: 8, kind: 'yin', changing: false };
}
