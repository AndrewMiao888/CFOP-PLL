export type CommonSequence = {
  name: string
  moves: string
  family: string
  explanation: string
  exampleId?: string
}

export function worksOnTwoByTwo(sequence: CommonSequence): boolean {
  return sequence.moves.split(/\s+/).every(move => /^[URFDLB](?:2'?|')?$/.test(move))
}

// The short names describe move groups, not extra turns to add to an algorithm.
export const commonSequences: CommonSequence[] = [
  { name: 'Sexy', moves: "R U R' U'", family: 'Right-hand triggers', explanation: 'The four-move trigger used throughout F2L, OLL and PLL.', exampleId: 'oll-45' },
  { name: 'Inverse sexy', moves: "U R U' R'", family: 'Right-hand triggers', explanation: 'Sexy in reverse order with every turn inverted.', exampleId: 'f2l-1' },
  { name: 'Back sexy', moves: "R' U' R U", family: 'Right-hand triggers', explanation: 'An R-prime start with the top turns reversed.', exampleId: 'oll-6' },
  { name: 'Double sexy', moves: "R U R' U' R U R' U'", family: 'Right-hand triggers', explanation: 'Two sexy triggers in succession.', exampleId: 'oll-48' },
  { name: 'Lefty sexy', moves: "L' U' L U", family: 'Left-hand triggers', explanation: 'Also called left sexy: the left-hand mirror of sexy.', exampleId: 'oll-43' },
  { name: 'Inverse lefty sexy', moves: "U' L' U L", family: 'Left-hand triggers', explanation: 'Lefty sexy in reverse order with every turn inverted.', exampleId: 'f2l-4' },
  { name: 'Double lefty sexy', moves: "L' U' L U L' U' L U", family: 'Left-hand triggers', explanation: 'Two lefty sexy triggers in succession.', exampleId: 'oll-47' },
  { name: 'Sledge', moves: "R' F R F'", family: 'Front-face triggers', explanation: 'Also called sledgehammer; a common F/R trigger.', exampleId: 'oll-33' },
  { name: 'Hedge / inverse sledge', moves: "F R' F' R", family: 'Front-face triggers', explanation: 'Also called hedgeslammer: the inverse of sledge.', exampleId: 'pll-Nb' },
  { name: 'Lefty sledge', moves: "L F' L' F", family: 'Front-face triggers', explanation: 'The left-hand mirror of sledgehammer.', exampleId: 'f2l-28' },
  { name: 'Left hedge / inverse lefty sledge', moves: "F' L F L'", family: 'Front-face triggers', explanation: 'The inverse of lefty sledge.', exampleId: 'f2l-1' },
  { name: 'Wide sexy', moves: "r U R' U'", family: 'Wide turns', explanation: 'A sexy-style opening with both right layers turning together.', exampleId: 'oll-24' },
  { name: 'Wide insert', moves: "U R U' r'", family: 'Wide turns', explanation: 'A short R/U insertion closed by a wide r-prime turn.', exampleId: 'oll-20' },
  { name: 'Sune', moves: "R U R' U R U2 R'", family: 'Longer patterns', explanation: 'A seven-move corner orientation pattern.', exampleId: 'oll-27' },
  { name: 'Anti-Sune', moves: "R U2 R' U' R U' R'", family: 'Longer patterns', explanation: 'The matching opposite corner orientation pattern.', exampleId: 'oll-26' },
  { name: 'Righty Square', moves: "r U2 R' U' R U' r'", family: 'Longer patterns', explanation: 'Anti-Sune-like middle moves framed by wide turns.', exampleId: 'oll-6' },
  { name: 'Lefty Square', moves: "r' U2 R U R' U r", family: 'Longer patterns', explanation: 'The mirror of Righty Square.', exampleId: 'oll-5' },
  { name: 'T shape', moves: "F R U R' U' F'", family: 'Longer patterns', explanation: 'F, sexy, F-prime. Also used as an OLL case.', exampleId: 'oll-45' },
  { name: 'Key shape', moves: "R U R' U' R' F R F'", family: 'Longer patterns', explanation: 'Sexy followed directly by sledge.', exampleId: 'oll-33' },
  { name: 'P shape', moves: "f R U R' U' f'", family: 'Longer patterns', explanation: 'Wide front turn, sexy, then undo the wide front turn.', exampleId: 'oll-44' },
  { name: 'Niklas', moves: "R U' L' U R' U' L U", family: 'Corner cycles', explanation: 'Cycles three corners. Used when positioning corners before orienting them on a beginner 2×2.' },
  { name: 'Beginner Niklas setup', moves: "U R U' L' U R' U' L", family: 'Corner cycles', explanation: 'A common starting angle for the beginner corner-positioning sequence.' },
  { name: 'Inverse Niklas', moves: "U' L' U R U' L U R'", family: 'Corner cycles', explanation: 'Reverses the three-corner cycle.' },
  { name: 'Right insert', moves: "R U R'", family: 'Three-move triggers', explanation: 'Opens the right slot, moves the top, and closes the slot.' },
  { name: 'Left insert', moves: "L' U' L", family: 'Three-move triggers', explanation: 'Left-hand mirror of the right insert.' },
  { name: 'Right inverse insert', moves: "R U' R'", family: 'Three-move triggers', explanation: 'A short right-side insertion with U-prime.' },
  { name: 'Left inverse insert', moves: "L' U L", family: 'Three-move triggers', explanation: 'A short left-side insertion with U.' }
]
