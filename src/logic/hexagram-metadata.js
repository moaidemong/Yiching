const TRIGRAM_ORDER = [
  '111',
  '110',
  '101',
  '100',
  '011',
  '010',
  '001',
  '000',
];

const KING_WEN_MATRIX = [
  [1, 43, 14, 34, 9, 5, 26, 11],
  [10, 58, 38, 54, 61, 60, 41, 19],
  [13, 49, 30, 55, 37, 63, 22, 36],
  [25, 17, 21, 51, 42, 3, 27, 24],
  [44, 28, 50, 32, 57, 48, 18, 46],
  [6, 47, 64, 40, 59, 29, 4, 7],
  [33, 31, 56, 62, 53, 39, 52, 15],
  [12, 45, 35, 16, 20, 8, 23, 2],
];

const HEXAGRAM_NAMES = [
  '',
  'The Creative',
  'The Receptive',
  'Difficulty at the Beginning',
  'Youthful Folly',
  'Waiting',
  'Conflict',
  'The Army',
  'Holding Together',
  'Small Accumulating',
  'Treading',
  'Peace',
  'Standstill',
  'Fellowship with Men',
  'Possession in Great Measure',
  'Modesty',
  'Enthusiasm',
  'Following',
  'Work on What Has Been Spoiled',
  'Approach',
  'Contemplation',
  'Biting Through',
  'Grace',
  'Splitting Apart',
  'Return',
  'Innocence',
  'The Taming Power of the Great',
  'Nourishment',
  'Preponderance of the Great',
  'The Deep',
  'The Clinging',
  'Influence',
  'Duration',
  'Retreat',
  'The Power of the Great',
  'Progress',
  'Darkening of the Light',
  'The Family',
  'Opposition',
  'Obstruction',
  'Deliverance',
  'Decrease',
  'Increase',
  'Breakthrough',
  'Coming to Meet',
  'Gathering Together',
  'Pushing Upward',
  'Oppression',
  'The Well',
  'Revolution',
  'The Cauldron',
  'The Arousing',
  'Keeping Still',
  'Development',
  'The Marrying Maiden',
  'Abundance',
  'The Wanderer',
  'The Gentle',
  'The Joyous',
  'Dispersion',
  'Limitation',
  'Inner Truth',
  'Preponderance of the Small',
  'After Completion',
  'Before Completion',
];

function lineToBit(line) {
  return line.kind === 'yang' ? '1' : '0';
}

export function getHexagramMetadata(lines) {
  if (!lines || lines.length !== 6) {
    return null;
  }

  const lower = lines.slice(0, 3).map(lineToBit).join('');
  const upper = lines.slice(3, 6).map(lineToBit).join('');
  const lowerIndex = TRIGRAM_ORDER.indexOf(lower);
  const upperIndex = TRIGRAM_ORDER.indexOf(upper);

  if (lowerIndex === -1 || upperIndex === -1) {
    return null;
  }

  const number = KING_WEN_MATRIX[lowerIndex][upperIndex];

  return {
    number,
    name: HEXAGRAM_NAMES[number],
  };
}
