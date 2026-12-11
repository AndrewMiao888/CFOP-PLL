import type { Lesson } from './lessons'

export const rouxLessons: Lesson[] = [
  {
    id: 'roux-first-block', track: 'roux', number: '01', title: 'Build the first block', short: 'A 1×2×3 block on the left', duration: '8 min', color: 'coral',
    intro: 'Roux begins with a solved 1×2×3 block on one side, usually the left. Think in matching pieces and small squares instead of building a cross.',
    outcome: 'The left two columns of the bottom two layers form one solid block, with stickers matching their centers.',
    steps: [
      { title: 'Fix your orientation', body: 'Choose a bottom color and a left color. Keep those centers in the same places while you learn the block so piece locations stay predictable.' },
      { title: 'Place the bottom-left edge', body: 'Find the edge containing your bottom and left colors. Bring it between those two centers; match both stickers, not just the bottom one.' },
      { title: 'Make a square', body: 'Pair a bottom-left corner with the edge that belongs above it. Connect that pair to the bottom-left edge to make a 1×2×2 square.' },
      { title: 'Extend the block', body: 'Build the second corner-edge pair and attach it beside the square. Use the open right side as working space rather than breaking solved pieces.' }
    ], algorithms: [],
    tip: 'Practice a first block on the same colors until you can see the two corner-edge pairs before turning.',
    checkpoint: 'A complete 1×2×3 block sits on the left, with its bottom and side stickers matched.'
  },
  {
    id: 'roux-second-block', track: 'roux', number: '02', title: 'Build the second block', short: 'Mirror the block on the right', duration: '9 min', color: 'amber',
    intro: 'Make another 1×2×3 block on the right while keeping the first block intact. The open middle slice remains unsolved for the final stage.',
    outcome: 'Two opposite side blocks are solved; the four upper corners and six edges remain.',
    steps: [
      { title: 'Locate the right-side pieces', body: 'Find the bottom-right edge and the two corners and two middle edges belonging to the right block. Ignore the middle-slice edges for now.' },
      { title: 'Build a right square', body: 'Solve one corner-edge pair and connect it to the bottom-right edge. U and R turns give you working space without disturbing the left block.' },
      { title: 'Add the final pair', body: 'Pair the remaining right corner and edge in the upper layer, then insert them into the open right slot.' },
      { title: 'Check both blocks', body: 'The left and right bottom corners and their neighboring edges should match all side centers. Leave the central M slice free.' }
    ], algorithms: [],
    tip: 'If a move breaks the first block, undo it and look for a U, R or M setup that exposes the target pieces.',
    checkpoint: 'Two 1×2×3 blocks stand opposite each other; only U corners and six edges are unsolved.'
  },
  {
    id: 'roux-cmll', track: 'roux', number: '03', title: 'Solve the top corners', short: 'CMLL: orient and permute', duration: '8 min', color: 'violet',
    intro: 'CMLL solves all four last-layer corners while allowing the unsolved middle-slice edges to move. A beginner-friendly route uses two looks: orientation, then position.',
    outcome: 'All eight corners are solved, even though the U and M edges may still be mixed.',
    steps: [
      { title: 'Orient the corners', body: 'Look only at the top-color stickers on the four U corners. Use Sune from a suitable U angle; recheck and repeat until all four top-color stickers face up.' },
      { title: 'Find headlights', body: 'A side with two equal-colored U corner stickers has headlights. Turn U to place those headlights on the left for the adjacent-corner swap below.' },
      { title: 'Put corners in place', body: 'Use the corner swap, then inspect the corner side colors again. If no headlights exist, perform it once and look again. Ignore any U or M edges it moves.' }
    ],
    algorithms: [
      { label: 'Sune · corner orientation', moves: "R U R' U R U2 R'", note: 'Use a U setup and repeat as needed until all top corners face up.' },
      { label: 'Adjacent corner swap', moves: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'Hold matching corner stickers on the left; this swaps the right pair.' }
    ],
    tip: 'CMLL differs from PLL: the middle-slice edges are deliberately free to move.',
    checkpoint: 'All four U corners are oriented and positioned relative to the side centers.'
  },
  {
    id: 'roux-lse', track: 'roux', number: '04', title: 'Finish the last six edges', short: 'LSE with M and U turns', duration: '10 min', color: 'mint',
    intro: 'With both blocks and all corners solved, only six edges and the M-slice centers remain. Roux finishes using U and M turns.',
    outcome: 'All edges and centers align; the cube is solved.',
    steps: [
      { title: 'Orient the six edges', body: 'Hold a top-color center on U. Count edges whose top or bottom color faces sideways. Use U and M setups to pair and flip bad edges until all six are oriented.' },
      { title: 'Place the left and right U edges', body: 'Use U and M moves to bring the two edges that belong at UL and UR into their slots. Preserve the oriented edges as you work.' },
      { title: 'Finish the M slice', body: 'Cycle the remaining four center-slice edges with U and M turns. Finally align U and M so every sticker matches its center.' }
    ],
    algorithms: [
      { label: 'Front arrow · edge orientation', moves: "M' U M", note: 'For an arrow with bad edges at UL, UF, UR and DF. Keep a top/bottom color center on U. U can also be U′ in this trigger.' },
      { label: 'Back arrow · edge orientation', moves: "M U M'", note: 'For the mirrored arrow: bad edges at UL, UB, UR and DB. These triggers need the matching pattern; recheck the six edges after setups.' },
      { label: 'Front swap', moves: "M' U2 M", note: 'Exchange UF with DF while keeping edge orientation. Also exchanges UL and UR and moves the top corners by U2; account for the entire sequence.' },
      { label: 'Back swap', moves: "M U2 M'", note: 'Exchange UB with DB while keeping edge orientation. Use U setups to bring a wanted edge above its destination.' },
      { label: 'Opposite M-slice pairs', moves: 'M2 U2 M2 U2', note: 'Use only for the matching final four-edge pattern. Keeps corners fixed and exchanges UF with UB and DF with DB.' }
    ],
    tip: 'M turns in the same direction as L. Work slowly enough to track the six remaining edges.',
    checkpoint: 'Both blocks, every corner, all six remaining edges and the centers are aligned.'
  }
]

export const zzLessons: Lesson[] = [
  {
    id: 'zz-eoline', track: 'zz', number: '01', title: 'Orient edges and make a line', short: 'EOLine on the bottom', duration: '11 min', color: 'violet',
    intro: 'ZZ starts by orienting all twelve edges, then placing the front and back bottom edges to form a line. This makes the rest of the solve mostly U, R and L turns.',
    outcome: 'All edges are oriented and the DF and DB edges form a correctly matched line through the bottom center.',
    steps: [
      { title: 'Choose a fixed view', body: 'Keep one color on U and one on F while checking edge orientation. Changing the reference face changes which edges count as misoriented.' },
      { title: 'Find the bad edges', body: 'Inspect all twelve edges and mark those that would need an F or B quarter turn to be solved in your chosen view. Bad edges appear in an even number.' },
      { title: 'Orient them together', body: 'Use U, R and L setups to bring bad edges to F or B; a quarter turn of F or B changes their orientation. Recheck all twelve before building the line.' },
      { title: 'Place the line edges', body: 'Put the two bottom-color edges that belong at DF and DB into position without creating new bad edges.' }
    ], algorithms: [],
    tip: 'EOLine is the steepest part of ZZ. Practice edge orientation by itself before trying to plan the line too.',
    checkpoint: 'DF and DB match their centers, and all twelve edges are oriented in the same fixed view.'
  },
  {
    id: 'zz-left-block', track: 'zz', number: '02', title: 'Build the left block', short: 'Pair without losing EO', duration: '8 min', color: 'coral',
    intro: 'Use the oriented edges to make a left-side 1×2×3 block. U, L and R turns preserve the edge orientation established in EOLine.',
    outcome: 'The left two first-layer slots are filled and the bottom line remains intact.',
    steps: [
      { title: 'Choose a left pair', body: 'Find one bottom-color corner and the middle edge with its two side colors. Bring both to the top layer.' },
      { title: 'Pair the pieces', body: 'Use U turns and a short L or R trigger to connect the corner and edge. Check that the edge keeps its correct orientation.' },
      { title: 'Insert twice', body: 'Insert that pair into the left block, then repeat with the second pair. Keep the DF–DB line solved throughout.' }
    ],
    algorithms: [{ label: 'Left slot trigger', moves: "L' U' L", note: 'A short insertion idea; adjust U to the actual pair before applying it.' }],
    tip: 'Avoid F and B quarter turns after EOLine or you may lose the edge orientation you planned.',
    checkpoint: 'The left 1×2×3 block is solved and the bottom line is still matched.'
  },
  {
    id: 'zz-right-block', track: 'zz', number: '03', title: 'Finish the first two layers', short: 'Complete the right block', duration: '8 min', color: 'amber',
    intro: 'Solve the two right corner-edge pairs while protecting the line and left block. When both blocks are complete, the entire first two layers are solved.',
    outcome: 'F2L is complete and every U-layer edge already faces the correct way.',
    steps: [
      { title: 'Use the open side', body: 'Bring a right corner and its matching middle edge into the U layer without disturbing the finished left block.' },
      { title: 'Pair and insert', body: 'Use U and R moves to make a pair and insert it into the right slot. Repeat for the last pair.' },
      { title: 'Check the top cross', body: 'Because EO was preserved, all four U edges should be oriented. If the top cross is missing, revisit the first incorrect F or B quarter turn.' }
    ],
    algorithms: [{ label: 'Right slot trigger', moves: "R U R'", note: 'A useful pair movement; use a U setup for the specific case.' }],
    tip: 'The solved top edge orientation is ZZ’s reward for doing EOLine first.',
    checkpoint: 'Both first layers are complete and all four U edges face upward.'
  },
  {
    id: 'zz-last-layer', track: 'zz', number: '04', title: 'Solve the last layer', short: 'Corners, then permutation', duration: '8 min', color: 'mint',
    intro: 'The U edges are already oriented. Start with corner orientation, then use PLL to place the remaining last-layer pieces.',
    outcome: 'All top stickers and side rows match; the cube is solved.',
    steps: [
      { title: 'Orient U corners', body: 'Read the yellow corner pattern. Apply a matching corner-orientation algorithm, such as Sune, until the entire top face is one color.' },
      { title: 'Permute the top pieces', body: 'Recognize the corner and edge positions, then use a PLL algorithm from the case library. Start with the familiar two-look route if needed.' },
      { title: 'Align U', body: 'Finish with a U, U\' or U2 adjustment so each side matches its center.' }
    ],
    algorithms: [{ label: 'Sune · corner orientation', moves: "R U R' U R U2 R'", note: 'One useful last-layer corner pattern after EOLine.' }],
    tip: 'Advanced ZZ finishes exist, but corner orientation plus PLL gives you a complete, learnable first ZZ solve.',
    checkpoint: 'The top face and all four side faces are solved.'
  }
]

export const petrusLessons: Lesson[] = [
  {
    id: 'petrus-2x2x2', track: 'petrus', number: '01', title: 'Build a 2×2×2 block', short: 'Start from one corner', duration: '7 min', color: 'coral',
    intro: 'Petrus begins with a small solved cube around one corner: three centers, three edges and one corner. You are free to start from whichever corner looks easiest.',
    outcome: 'A true 2×2×2 corner block is solved, including its side colors.',
    steps: [
      { title: 'Choose an anchor corner', body: 'Find a corner and its three matching centers. Use that corner as the anchor of your mini-cube.' },
      { title: 'Connect the three edges', body: 'Bring each matching edge next to the anchor so both stickers match their centers. Build a small square, then close the 2×2×2 block.' },
      { title: 'Check the whole block', body: 'Rotate the cube and inspect every sticker on the block. A single-color face without matched sides is not complete.' }
    ], algorithms: [],
    tip: 'Look for an already paired corner and edge during inspection; it often makes the first block much easier.',
    checkpoint: 'The chosen corner, its three neighboring edges and three centers form a solved 2×2×2 block.'
  },
  {
    id: 'petrus-2x2x3', track: 'petrus', number: '02', title: 'Expand to 2×2×3', short: 'Add one more slice', duration: '8 min', color: 'amber',
    intro: 'Extend your mini-cube by one layer. Keep the original 2×2×2 intact while solving the next corner-edge pieces as a group.',
    outcome: 'A contiguous 2×2×3 block is solved.',
    steps: [
      { title: 'Identify the missing slice', body: 'Look at the empty side directly beside your 2×2×2 block. Find the corner and edge pieces that will extend it.' },
      { title: 'Pair outside the block', body: 'Use the unsolved part of the cube as working space. Make a corner-edge pair before inserting it into the growing block.' },
      { title: 'Complete the extension', body: 'Insert the remaining pieces and verify that both layers of the 2×2×3 block match their centers.' }
    ], algorithms: [],
    tip: 'Temporarily moving a solved piece is fine if you restore the whole block at the end of the sequence.',
    checkpoint: 'The initial 2×2×2 has become a fully matched 2×2×3 block.'
  },
  {
    id: 'petrus-eo', track: 'petrus', number: '03', title: 'Orient the remaining edges', short: 'Fix bad edges early', duration: '9 min', color: 'violet',
    intro: 'Before completing F2L, Petrus corrects edge orientation in the unsolved section. This keeps the last-layer edge orientation easy later.',
    outcome: 'Every unsolved edge has good orientation relative to the block and your chosen cube view.',
    steps: [
      { title: 'Keep a fixed reference', body: 'Hold the 2×2×3 block in one orientation while judging edges. Mark the edges that would need an F or B quarter turn to solve.' },
      { title: 'Pair bad edges', body: 'Use the open faces to bring bad edges into positions where a face quarter turn flips them together. Recheck after each attempt.' },
      { title: 'Protect the block', body: 'Complete any setup and undo moves so the 2×2×3 is restored. Check that no bad edges remain before moving on.' }
    ], algorithms: [],
    tip: 'A block gives you room to change edge orientation before you close the first two layers.',
    checkpoint: 'The block is intact and all remaining edges are correctly oriented.'
  },
  {
    id: 'petrus-f2l', track: 'petrus', number: '04', title: 'Finish two layers', short: 'Close the open slots', duration: '8 min', color: 'mint',
    intro: 'With edge orientation settled, fill the remaining first-two-layer slots without undoing the 2×2×3 block.',
    outcome: 'The first two layers are complete; only the U layer remains.',
    steps: [
      { title: 'Find each matching pair', body: 'Identify a bottom corner and the middle edge sharing its two side colors. Bring both into the open upper area.' },
      { title: 'Insert into the free slot', body: 'Pair the pieces with U and side turns, then insert into the remaining F2L slot while preserving the block.' },
      { title: 'Confirm edge orientation', body: 'The bottom two layers should match their centers, and the four U edges should already face the right way.' }
    ], algorithms: [],
    tip: 'If a move spoils a solved block, undo it before trying a different insertion angle.',
    checkpoint: 'F2L is complete and the U edges are oriented.'
  },
  {
    id: 'petrus-corner-position', track: 'petrus', number: '05', title: 'Position the top corners', short: 'Put corners in their homes', duration: '6 min', color: 'coral',
    intro: 'Petrus now places all four last-layer corners in the correct slots. Their top-color stickers do not need to face up yet.',
    outcome: 'Each U corner has the right three colors for its location.',
    steps: [
      { title: 'Inspect three colors', body: 'Compare each top corner with the centers around its slot. Ignore which way the top-color sticker points.' },
      { title: 'Swap adjacent corners', body: 'If two adjacent corners need exchanging, use the T permutation with a U setup. If the mismatch is diagonal, perform a swap once, recheck, then solve the adjacent case.' },
      { title: 'Recheck all four', body: 'Turn U if needed so every corner occupies its home position before you orient them.' }
    ],
    algorithms: [{ label: 'Adjacent corner swap · T perm', moves: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'Also moves top edges; those are solved in the final step.' }],
    tip: 'Position and orientation are separate checks. A twisted corner can still be in the correct slot.',
    checkpoint: 'All four top corners occupy their correct slots.'
  },
  {
    id: 'petrus-corner-orientation', track: 'petrus', number: '06', title: 'Orient the top corners', short: 'Make one solid top face', duration: '6 min', color: 'amber',
    intro: 'Now twist the placed top corners so the top face becomes one color. Keep the completed first two layers intact.',
    outcome: 'All U corners and edges face upward.',
    steps: [
      { title: 'Read the corner pattern', body: 'Count top-color corner stickers facing upward and note which way the others point.' },
      { title: 'Twist without changing corner positions', body: 'Use Sune or Anti-Sune below, including the final U2. This restores the corner positions after twisting. Change the holding angle with a whole-cube y rotation; if you use a U setup instead, undo that setup afterward. Recheck the pattern between repetitions.' },
      { title: 'Leave edge positions for last', body: 'The entire top face should be one color, even if side colors on U edges are still mixed.' }
    ],
    algorithms: [
      { label: 'Sune · restore corner positions', moves: "R U R' U R U2 R' U2", note: 'The final U2 restores the corner locations. From a solved cube, the inverse of this complete sequence is a practice setup for this exact pattern.' },
      { label: 'Anti-Sune · restore corner positions', moves: "R U2 R' U' R U' R' U2", note: 'Use the inverse as a second practice setup. Both sequences preserve F2L and edge orientation; only the U edges may need permuting afterward.' }
    ],
    tip: 'The U edges were oriented earlier, so this stage only needs to turn the corners.',
    checkpoint: 'All nine U stickers face up.'
  },
  {
    id: 'petrus-edge-position', track: 'petrus', number: '07', title: 'Position the final edges', short: 'Cycle and align the top', duration: '6 min', color: 'mint',
    intro: 'The last pieces are the U edges. Cycle them into place and finish with a U alignment.',
    outcome: 'Every sticker matches its center; the cube is solved.',
    steps: [
      { title: 'Find a matching side', body: 'Turn U and look for a side whose U edge already matches the center. Hold that solved side at the back.' },
      { title: 'Cycle the other three', body: 'Choose Ua or Ub according to the direction the unsolved edges need to travel. If none match initially, do one cycle and inspect again.' },
      { title: 'Finish the alignment', body: 'Use U, U\' or U2 to line up the four side rows.' }
    ],
    algorithms: [
      { label: 'Ua edge cycle', moves: "R U' R U R U R U' R' U' R2", note: 'Cycles three top edges in one direction.' },
      { label: 'Ub edge cycle', moves: "R2 U R U R' U' R' U' R' U R'", note: 'Cycles them in the other direction.' }
    ],
    tip: 'The original Petrus route finishes with corner position, corner orientation, then edge position.',
    checkpoint: 'All six faces are one color.'
  }
]
