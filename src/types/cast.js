/**
 * @typedef {6 | 7 | 8 | 9} LineValue
 */

/**
 * @typedef {'yin' | 'yang'} LineKind
 */

/**
 * @typedef {Object} Line
 * @property {LineValue} value
 * @property {LineKind} kind
 * @property {boolean} changing
 */

/**
 * @typedef {Object} ChangeStep
 * @property {number} passIndex
 * @property {number} stalksBefore
 * @property {number} splitLeft
 * @property {number} splitRight
 * @property {number} removedFromRight
 * @property {number} leftRemainder
 * @property {number} rightRemainder
 * @property {number} removedTotal
 * @property {number} stalksAfter
 */

/**
 * @typedef {Object} LineCast
 * @property {number} lineIndex
 * @property {ChangeStep[]} steps
 * @property {Line} result
 */

/**
 * @typedef {Object} HexagramCast
 * @property {Line[]} lines
 * @property {LineCast[]} lineCasts
 */

export const LINE_VALUES = /** @type {const} */ ([6, 7, 8, 9]);
