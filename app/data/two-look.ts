import type { Lesson } from './lessons'

export type TwoLookSet = 'OLL' | 'PLL'
export const twoLookIds = {
  OLL: ['oll-45', 'oll-44', 'oll-27', 'oll-26', 'oll-21', 'oll-22', 'oll-23', 'oll-24', 'oll-25'],
  PLL: ['pll-T', 'pll-Y', 'pll-Ua', 'pll-Ub', 'pll-H', 'pll-Z']
}
export const twoLookNames: Record<string, string> = {
  'oll-45': 'Line', 'oll-44': 'L shape', 'oll-27': 'Sune', 'oll-26': 'Anti-Sune',
  'oll-21': 'H / double headlights', 'oll-22': 'Pi', 'oll-23': 'Headlights', 'oll-24': 'Chameleon', 'oll-25': 'Kite',
  'pll-T': 'T perm', 'pll-Y': 'Y perm', 'pll-Ua': 'Ua perm', 'pll-Ub': 'Ub perm', 'pll-H': 'H perm', 'pll-Z': 'Z perm'
}
export const twoLookCues: Record<string, string> = {
  'oll-45': 'Two opposite yellow edges. Match the horizontal line; ignore the corners.',
  'oll-44': 'Two neighboring yellow edges. Match the L to this algorithm’s diagram; ignore the corners.',
  'oll-27': 'One yellow corner on top. Check the other three yellow stickers to distinguish Sune from Anti-Sune.',
  'oll-26': 'One yellow corner on top, with the side-facing yellows twisted the other way from Sune.',
  'oll-21': 'No yellow corners on top. Two opposite sides have yellow corner headlights.',
  'oll-22': 'No yellow corners on top. Only one side has yellow corner headlights.',
  'oll-23': 'Two adjacent yellow corners on top; the other two yellows make headlights on one side.',
  'oll-24': 'Two adjacent yellow corners on top; the side-facing yellows point in opposite directions.',
  'oll-25': 'Two diagonal yellow corners on top. Check the two side-facing yellows for the holding angle.',
  'pll-T': 'One pair of corner headlights: an adjacent corner swap. Hold those headlights on the left for this algorithm.',
  'pll-Y': 'No corner headlights: a diagonal corner swap. This algorithm also swaps edges; solve those in look two.',
  'pll-Ua': 'One solved side and a three-edge cycle. Hold the solved side in front. The left edge is opposite its side center; finish with U2.',
  'pll-Ub': 'One solved side and the opposite three-edge cycle. Hold the solved side in front. The right edge is opposite its side center.',
  'pll-H': 'No solved side. Opposite edges need to exchange places.',
  'pll-Z': 'No solved side. Two pairs of neighboring edges need to exchange places; match the diagram before turning.'
}
export const twoLookStages = {
  OLL: [
    { title: 'Make the yellow cross', lesson: 'twolook-oll-edges', summary: 'Read only the four edges. Line, L, dot, or already done.', ids: twoLookIds.OLL.slice(0, 2) },
    { title: 'Finish the yellow face', lesson: 'twolook-oll-corners', summary: 'Keep the cross. Read the four corners, then use one of seven patterns.', ids: twoLookIds.OLL.slice(2) }
  ],
  PLL: [
    { title: 'Put the corners in place', lesson: 'twolook-pll-corners', summary: 'Look around the side strips for matching corner headlights.', ids: twoLookIds.PLL.slice(0, 2) },
    { title: 'Cycle the last four edges', lesson: 'twolook-pll-edges', summary: 'Find a solved side or check which edges need to trade places.', ids: twoLookIds.PLL.slice(2) }
  ]
}

export const twoLookLessons: Lesson[] = [
  {
    id: 'twolook-oll-edges', track: 'cfop', number: '13', title: '2-look OLL: yellow cross', short: 'Line, L, dot, and the cross skip', duration: '6 min', color: 'amber',
    intro: 'Two-look OLL splits orientation into edges, then corners. Start with the first two layers solved, yellow up, and white down. In this first look, only the four yellow edge stickers matter.',
    outcome: 'Make a yellow cross without disturbing the first two layers.',
    steps: [
      { title: 'Count the yellow edges', body: 'Ignore the center and all corners. Four yellow edges means you can skip this look. Two yellow edges form either a straight line or an L. Zero makes a dot. One or three cannot occur on a normally assembled 3×3 with F2L solved; check the cube before continuing.' },
      { title: 'Solve the line', body: 'Use a U turn to put the two yellow edges at left and right. Keep the same front throughout F R U R′ U′ F′. The front turns wrap around a four-move right trigger. Check that all four edges now face up.' },
      { title: 'Solve the L', body: 'For the f R U R′ U′ f′ version below, put the yellow edges at the front and right. Lowercase f turns both front layers. Follow the L case diagram in the course. Other algorithms may use different starting angles; match the moves to their own diagram.' },
      { title: 'Solve the dot with what you know', body: 'Apply the line algorithm from any front. Stop and inspect the new L. Use U turns until its yellow edges are at front and right, then use the L algorithm. This is a combination of the same two algorithms, so there is no extra dot algorithm to memorize.' },
      { title: 'Move on only after the cross', body: 'The corners may still point in any direction and the side rows may be mixed. That is expected. Once all four edges face up, continue to the seven corner patterns. Do not repeat an edge algorithm on a finished cross.' }
    ],
    algorithms: [
      { label: 'Line • OLL 45', moves: "F R U R' U' F'", note: 'Yellow edges at left and right. Ignore corners.' },
      { label: 'L shape • OLL 44', moves: "f R U R' U' f'", note: 'Yellow edges at front and right for this version. Ignore corners.' }
    ],
    tip: 'The dot takes two executions. “Two-look” names the two orientation stages, rather than a promise of two algorithms on every solve.',
    checkpoint: 'Recognize line, L, dot and cross. Solve each without moving the finished first two layers out of place.'
  },
  {
    id: 'twolook-oll-corners', track: 'cfop', number: '14', title: '2-look OLL: seven corner cases', short: 'Sune, Anti-Sune, H, Pi, headlights, kite, chameleon', duration: '9 min', color: 'violet',
    intro: 'The yellow cross is complete. The seven remaining corner patterns cover every unsolved orientation, up to U setup turns. The goal is a fully yellow top; matching the side colors comes later.',
    outcome: 'Recognize and solve all seven corner-orientation families.',
    steps: [
      { title: 'Start with the number of yellow corners', body: 'One corner pointing up means Sune or Anti-Sune. None means H or Pi. Two means headlights, chameleon or kite. Four means OLL is already finished. Exactly three yellow corners is not a legal last-layer orientation.' },
      { title: 'Distinguish the one-corner cases', body: 'Sune and Anti-Sune share the same count, so inspect the side-facing yellow stickers. Open each case and use its inverse setup on a solved cube. Hold the cube to match the unrotated diagram and follow the short R/U sequence slowly.' },
      { title: 'Read the zero-corner cases', body: 'In H, yellow corner headlights appear on two opposite sides. Pi has one such pair. Use the yellow side strips to choose the correct holding angle; a top cross alone cannot distinguish these cases.' },
      { title: 'Read the two-corner cases', body: 'Kite has two diagonally opposite yellow corners on top. The other two cases have adjacent yellow corners: headlights has the two side-facing yellows together on one side, while chameleon has them pointing in opposite directions. Match both the top and the side strips.' },
      { title: 'Learn one pattern at a time', body: 'Open a case to edit its moves, drawing or notes. Copy its inverse setup, create the case from solved, name the pattern and execute. Build to five correct repetitions, then mix it with a second case. Use your own preferred algorithm if it preserves F2L and orients the top.' },
      { title: 'Check before PLL', body: 'All nine yellow stickers must face up and both lower layers must remain solved. Mixed side rows are normal. If an algorithm fails, compare the starting angle, prime turns and wide moves before adding speed.' }
    ],
    algorithms: [
      { label: 'Sune • OLL 27', moves: "R U R' U R U2 R'", note: 'Use the Sune card for the exact yellow sticker arrangement.' },
      { label: 'Anti-Sune • OLL 26', moves: "R U2 R' U' R U' R'", note: 'Use the Anti-Sune card; its holding angle differs from Sune.' },
      { label: 'H • OLL 21', moves: "R U2 R' U' R U R' U' R U' R'", note: 'Two opposite pairs of yellow headlights.' },
      { label: 'Pi • OLL 22', moves: "R U2 R2 U' R2 U' R2 U2 R", note: 'One pair of yellow headlights. Match the case view.' },
      { label: 'Headlights • OLL 23', moves: "R2 D R' U2 R D' R' U2 R'", note: 'D turns are viewed from below; the rest of your grip stays fixed.' },
      { label: 'Chameleon • OLL 24', moves: "r U R' U' r' F R F'", note: 'Lowercase r turns both right layers.' },
      { label: 'Kite • OLL 25', moves: "F' r U R' U' r' F R", note: 'Two diagonal yellow corners. Use the side yellows for recognition.' }
    ],
    tip: 'Video teachers may use another algorithm or angle. The case studio generates its starting diagram from the exact moves you save; use that diagram for your version.',
    checkpoint: 'Identify all seven patterns from a mixed set, orient the top, and explain why PLL is still needed.'
  },
  {
    id: 'twolook-pll-corners', track: 'cfop', number: '15', title: '2-look PLL: place the corners', short: 'Headlights, T perm and Y perm', duration: '7 min', color: 'mint',
    intro: 'Begin PLL with a completely yellow top and solved F2L. First put the four corners in the correct order around the top. Edges are allowed to move during this stage.',
    outcome: 'Arrange the corners so that a U adjustment aligns all four with their side centers.',
    steps: [
      { title: 'Look for corner headlights', body: 'Inspect the two corner stickers on each top side row. If they have the same color, that side has headlights. Ignore the edge sticker between them. Look around all four sides before deciding.' },
      { title: 'Skip when the corners are done', body: 'Headlights on every side mean the corner order is already correct. Turn U until those corners match their centers, then move to the edge stage. An unsolved edge does not prevent a corner skip.' },
      { title: 'Use T perm for one set of headlights', body: 'Put the existing headlights on the left. Perform the T algorithm below without changing your front midway through it. This swaps the two right-hand top corners and also exchanges two edges. The edge movement is expected.' },
      { title: 'Use Y perm with no headlights', body: 'No side has matching corner stickers: the corners need a diagonal swap. Use Y perm. For learning, use the card’s inverse setup and exact diagram. In a full solve, Y perm establishes correct corner order; use U afterward to align it with the centers.' },
      { title: 'Align and inspect again', body: 'Turn only U until all top corners match the two neighboring side centers. You should now see correct corner colors around every side. Keep yellow up and start the edge stage. If the corners do not all align, check your recognition and execution.' }
    ],
    algorithms: [
      { label: 'T perm • adjacent corners', moves: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'Hold the matching corner headlights on the left.' },
      { label: 'Y perm • diagonal corners', moves: "F R U' R' U' R U R' F' R U R' U' R' F R F'", note: 'Use when there are no corner headlights. Align the corners afterward.' }
    ],
    tip: 'A “bar” includes an edge and a corner. “Headlights” refers to the two corners on the same side. Check the corners specifically in this stage.',
    checkpoint: 'Solve both the one-headlight and no-headlight cases, then align all four corners with the centers.'
  },
  {
    id: 'twolook-pll-edges', track: 'cfop', number: '16', title: '2-look PLL: finish the edges', short: 'Ua, Ub, H, Z and the solved skip', duration: '8 min', color: 'coral',
    intro: 'All corners are now in the right order and the yellow face is still complete. Align the corners to their centers. Only the four upper edges remain: they form Ua, Ub, H, Z, or a skip.',
    outcome: 'Choose the right edge cycle, preserve the corners, and finish the cube.',
    steps: [
      { title: 'Check for a skip or a solved side', body: 'If every side row matches its center, you are done. Otherwise, one completely solved side means Ua or Ub. Put that side in front using a whole-cube y rotation so the aligned corners stay aligned with their centers.' },
      { title: 'Tell Ua and Ub apart', body: 'With the solved side in front, inspect the opposite-color edge. For Ua it is on the left; for Ub it is on the right. Confirm with the colored side strips on the cards.' },
      { title: 'Recognize H and Z', body: 'If no side is solved, inspect where each edge belongs. In H, opposite edges swap: front with back and left with right. In Z, the edges swap with neighbors in two pairs. H works from any y angle; for Z, match the card’s exact colored arrangement, using a U setup if its corners are offset from the centers. Finish the algorithm, then use AUF to realign.' },
      { title: 'Get comfortable with M turns', body: 'M moves the middle slice in the direction of L; M′ moves the other way. Keep the outer layers controlled and try slow finger flicks. M2 is a half turn. The Ua and Ub defaults use R/U turns, and Cubeflow can save a slice-based alternative.' },
      { title: 'Execute and finish with AUF', body: 'Keep the same front while reading the sequence. Some algorithms change the apparent center alignment during slice turns, so finish the entire sequence before judging it. At the end, use U, U′ or U2 if needed to align the top with all side centers.' },
      { title: 'Practice directions deliberately', body: 'Alternate Ua and Ub inverse setups from solved. Name the front edge’s destination before executing. Then add H and Z. If you can recognize the case but hesitate during it, drill its finger movements separately at a slower pace.' }
    ],
    algorithms: [
      { label: 'Ua', moves: "R U R' U R' U' R2 U' R' U R' U R U2", note: 'Solved side in front; left edge opposite. Includes final U2 AUF.' },
      { label: 'Ub', moves: "R' U R' U' R' U' R' U R U R2", note: 'Solved side in front; right edge opposite.' },
      { label: 'H', moves: "M2 U' M2 U2 M2 U' M2", note: 'Opposite edge swaps.' },
      { label: 'Z', moves: "M' U' M2 U' M2 U' M' U2 M2 U'", note: 'Neighboring edge swaps. Includes final U-prime AUF; match the diagram.' }
    ],
    tip: 'Do not name a U perm only by a clock direction viewed from an unspecified angle. Track an edge’s destination or match the side strips.',
    checkpoint: 'Solve all four edge cases correctly, then finish three complete last layers using both PLL stages.'
  },
  {
    id: 'twolook-practice', track: 'cfop', number: '17', title: 'Put two-look CFOP together', short: 'A complete solve and a repeatable practice plan', duration: '5 min', color: 'violet',
    intro: 'Your route is now cross, four F2L pairs, two-look OLL, and two-look PLL. Stop briefly between stages to recognize the next job. Build reliable decisions before trying to remove the pauses.',
    outcome: 'Complete a CFOP solve and choose a useful drill from your own mistakes.',
    steps: [
      { title: 'Start with a steady cross and F2L', body: 'Solve the cross on the bottom, checking each edge against its side center. Pair and insert the four F2L corner-edge pairs. Before moving on, inspect the whole first two layers, including the back slots.' },
      { title: 'Make two orientation decisions', body: 'Read the edges: line, L, dot or skip. Make the yellow cross. Then count upward yellow corners and inspect the side-facing yellows to select a corner case. When the top is fully yellow, OLL is complete.' },
      { title: 'Make two permutation decisions', body: 'Find corner headlights: all, one or none. Skip, T perm or Y perm as appropriate, then align the corners. Read the edges and choose Ua, Ub, H, Z or skip. Finish with a U adjustment.' },
      { title: 'Practice a weak case from solved', body: 'Open that case, expand the inverse setup, and copy it. Apply the setup to a solved cube. Say the recognition clue, match the angle and solve slowly. Repeat five times. Save a note about the turn or sticker you missed.' },
      { title: 'Make your own reference', body: 'Edit a lesson to add your preferred cues. In the case studio, rotate diagrams, toggle yellow, recolor PLL stickers, add arrows or replace moves and video links. Save the case, then export a PDF of your two-look case set for offline practice.' },
      { title: 'Choose the next step', body: 'Once the route is reliable, work on cross planning and F2L lookahead. Expand toward full PLL one family at a time, then full OLL. Your saved two-look cases are the same entries in the full library, so progress and customizations carry across.' }
    ], algorithms: [],
    tip: 'Mark a case learned when you can recognize and execute it without reading. Watching a video alone does not automatically mark anything complete.',
    checkpoint: 'Finish three untimed CFOP solves, record one recurring hesitation, and use its case setup for the next drill.'
  }
]
