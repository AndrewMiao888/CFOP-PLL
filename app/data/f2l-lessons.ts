import type { Lesson } from './lessons'
export const f2lLessons: Lesson[] = [
  {
    id: 'f2l-inserts', track: 'cfop', number: '06', title: 'F2L: your first pair', short: 'Recognize and insert a connected pair', duration: '7 min', color: 'amber',
    intro: 'A pair is a white corner plus the middle-layer edge sharing its two side colors. The white–green–orange corner belongs with the green–orange edge. Learn that one pair with the white cross on the bottom.',
    outcome: 'Insert one connected pair while keeping the cross and three other slots intact.',
    steps: [
      { title: 'Find the home slot', body: 'Hold yellow up and green in front. The space between green and orange, at front-right, is the home of this pair. The white corner goes on the bottom and the green–orange edge directly above it.' },
      { title: 'Build a practice setup', body: 'Start solved and perform R U R′. This lifts the front-right pair into the upper layer. Observe the joined side stickers. The inverse, R U′ R′, places the pair back.' },
      { title: 'Open, move, close', body: 'Follow the pair through each of the three turns. The side turn opens its slot, U brings the pair into line, and the reverse side turn closes the slot. The cross temporarily moves but returns at the end.' },
      { title: 'Learn the other insertion', body: 'From solved, try F′ U′ F, then undo it with F′ U F. These are the two front-right insertion directions. Do not apply both inserts to the same case: the position of the pair determines the correct one.' },
      { title: 'Make recognition deliberate', body: 'Alternate the two setups. Pause, identify the corner, edge and home slot, then solve. Keep the cube orientation fixed until both inserts feel predictable.' }
    ], algorithms: [{ label: 'Right insertion', moves: "R U' R'", note: 'Set up from solved with R U R′.' }, { label: 'Front insertion', moves: "F' U F", note: 'Set up from solved with F′ U′ F.' }],
    tip: 'Watch the pair, not your fingers. A connected pair has matching side stickers, not merely touching pieces.', checkpoint: 'Do five correct inserts of each type and confirm that the cross stays solved.'
  },
  {
    id: 'f2l-same', track: 'cfop', number: '07', title: 'F2L: matching top colors', short: 'Hide the corner to connect the pair', duration: '8 min', color: 'amber',
    intro: 'When white points sideways and the corner and edge have the same color facing up, move the edge around the corner to form an insertable pair.',
    outcome: 'Use an open slot as temporary space to connect a separated corner and edge.',
    steps: [
      { title: 'Check both pieces', body: 'Find the white corner and matching non-yellow edge in U. Confirm that white points sideways and compare their top stickers. This lesson is for the same-color case.' },
      { title: 'Choose an empty working slot', body: 'Use the pair’s home slot if possible. Move U until a side turn can hide the corner below the upper layer. Check that the temporary turn does not move a solved pair into U.' },
      { title: 'Move only the edge', body: 'With the corner hidden, use U to place the edge so that restoring the side turn connects the two pieces. Predict their side colors before turning; undo and adjust if the pair does not match.' },
      { title: 'Restore and insert', body: 'Reverse the hiding turn to restore the cross. The two pieces should now form a matching pair in U. Use U to line it up with its slot, then choose the corresponding basic insertion.' }
    ], algorithms: [], tip: 'The hide–move–restore idea is more useful than memorizing a long sequence without tracking the pair.', checkpoint: 'Explain why the edge moves during the U setup while the hidden corner stays still.'
  },
  {
    id: 'f2l-different', track: 'cfop', number: '08', title: 'F2L: different top colors', short: 'Create a pair that inserts together', duration: '8 min', color: 'coral',
    intro: 'With white sideways and different top colors, the corner and edge need a different relative position before insertion. Look at the side stickers as well as the top.',
    outcome: 'Distinguish same-color and different-color pairing instead of repeating the wrong trigger.',
    steps: [
      { title: 'Confirm the family', body: 'Both pieces should be in U and the corner’s white sticker should face sideways. The two upward-facing colors differ. If white is on top, use the next lesson instead.' },
      { title: 'Create working space', body: 'Use U and an empty slot to separate pieces that are joined incorrectly. Restore every temporary side turn so the cross returns. Avoid ejecting a solved neighboring pair.' },
      { title: 'Line up the colors', body: 'Inspect where the edge must sit relative to the corner for both side stickers to match in the slot. Hide one piece with a side turn, move the other with U, and restore. Use the video’s worked examples to see the relative positions.' },
      { title: 'Recognize the insertion', body: 'When the pair is correctly connected or aligned for a direct insertion, finish with a basic trigger. Stop if the stickers do not match; undo the last trigger and inspect the pairing setup.' }
    ], algorithms: [], tip: 'A pair can look connected from one side while its other side colors are wrong. Always check both.', checkpoint: 'Recognize whether the top colors match before making your first pairing move.'
  },
  {
    id: 'f2l-white-up', track: 'cfop', number: '09', title: 'F2L: white faces up', short: 'Turn an awkward case into a familiar one', duration: '7 min', color: 'violet',
    intro: 'A corner with white on U cannot use the same recognition rules as a sideways-white corner. Use a temporary slot turn to change its orientation relative to the edge.',
    outcome: 'Reduce white-up cases to one of the two pairing families you already know.',
    steps: [
      { title: 'Locate the matching edge', body: 'Ignore yellow edges. Identify the middle edge with the same two side colors as the white corner. Bring it to U if necessary using the extraction lesson.' },
      { title: 'Separate with a purpose', body: 'Do not repeatedly run R U R′ hoping for a match. Plan a U setup so the target corner can move through an empty slot without trapping the matching edge beside it incorrectly.' },
      { title: 'Change the corner view', body: 'Use a slot-opening turn, a U adjustment and the reverse slot turn. Track white throughout. Your target is white sideways with both pieces still available in U.' },
      { title: 'Reclassify and solve', body: 'Now compare the two top colors and apply the matching-color or different-color strategy. Insert the completed pair and inspect the solved slots.' }
    ], algorithms: [], tip: 'Learn one reliable reduction first. Optimize only after you can predict its result.', checkpoint: 'Set up a white-up case from the library and solve it twice without guessing.'
  },
  {
    id: 'f2l-extraction', track: 'cfop', number: '10', title: 'F2L: trapped pieces', short: 'Extract, separate, and repair a slot', duration: '9 min', color: 'mint',
    intro: 'Sometimes one piece is already in its slot, both pieces are connected incorrectly, or a piece is in another slot. Extracting deliberately turns these cases into familiar top-layer pairs.',
    outcome: 'Recover trapped pieces without repeatedly breaking solved pairs.',
    steps: [
      { title: 'Identify the trapped piece', body: 'Is the corner in the bottom, the edge in the middle, or both? Check whether the slot is actually solved before extracting anything. A correct corner with a flipped edge still needs attention.' },
      { title: 'Clear the landing area', body: 'Move the other target piece away with U before opening the slot. This prevents the extraction from joining the pair incorrectly or replacing one trapped piece with the other.' },
      { title: 'Lift and restore', body: 'With the working slot at front-right, a trigger such as R U R′ can lift its contents into U. Choose U or U′ according to where you want the pieces to land. Reverse the side turn to restore the cross.' },
      { title: 'Solve a familiar family', body: 'Once both pieces are in U, inspect white and the top colors. Separate any wrong connection using the same hide–move–restore idea, then pair and insert.' },
      { title: 'Explore direct solutions', body: 'Filter the case library by Corner in slot, Edge in slot, or Both in slot. Use each inverse setup from solved. Compare its algorithm with your intuitive extraction and save the version you prefer.' }
    ], algorithms: [{ label: 'Front-right extraction example', moves: "R U R'", note: 'Choose a U setup first so the other target piece does not get trapped.' }], tip: 'An extra extraction is fine while learning. Preserving solved work matters more than minimizing every turn.', checkpoint: 'Solve one case from each trapped-piece group in the library.'
  },
  {
    id: 'f2l-advanced-slots', track: 'cfop', number: '11', title: 'F2L: all four slots', short: 'Reduce rotations and use both hands', duration: '9 min', color: 'coral',
    intro: 'The 41 library cases are shown for the front-right slot. During real solves, the same pairing ideas apply to all four slots, and the best choice is often the easiest visible pair.',
    outcome: 'Solve pairs in different slots while reducing unnecessary whole-cube rotations.',
    steps: [
      { title: 'Learn with rotations first', body: 'Rotate the whole cube around y to bring the target slot to front-right. This is different from turning U: U moves upper-layer pieces, while y changes your whole view.' },
      { title: 'Add left-hand inserts', body: 'Practice the front-left mirror using L′ U L or L′ U′ L as appropriate. Create a setup by inverting the exact insertion you intend to practice.' },
      { title: 'Leave yourself visibility', body: 'Solve easy back slots when practical so the remaining open slots stay visible in front. Do not force a difficult pair merely to follow a fixed order.' },
      { title: 'Separate view from notation', body: 'Rotating a library diagram helps recognition but does not rewrite its algorithm. For a new slot, deliberately choose a new holding angle or record a transformed algorithm as a personal case.' },
      { title: 'Optimize one case', body: 'Compare a comfortable intuitive solution with the advanced video. Save the one that is reliable for your grip. A shorter algorithm with awkward regrips may be slower for you.' }
    ], algorithms: [{ label: 'Left insertion', moves: "L' U L", note: 'Set up from solved with L′ U′ L.' }], tip: 'Keep your thumbs near the front and learn U flicks with both index fingers.', checkpoint: 'Solve all four pairs without turning the cube upside down.'
  },
  {
    id: 'f2l-lookahead', track: 'cfop', number: '12', title: 'F2L: flow and lookahead', short: 'See your next pair before finishing this one', duration: '8 min', color: 'amber',
    intro: 'Lookahead is the habit of searching for the next useful pieces while executing a familiar solution. It depends on reliable recognition and comfortable inserts.',
    outcome: 'Make fewer pauses between pairs while maintaining accurate turns.',
    steps: [
      { title: 'Slow down on purpose', body: 'Choose a speed at which you can track pieces. A continuous slow solve is a better drill than fast algorithms separated by long searches.' },
      { title: 'Commit to the current pair', body: 'Identify its solution before turning. If you still need to watch every move, practice that case separately until the sequence is predictable.' },
      { title: 'Look for one next piece', body: 'While inserting the current pair, find a white corner for the next pair. Then expand to tracking its matching edge. You do not need to plan every future move at once.' },
      { title: 'Use small practice blocks', body: 'Do five untimed solves focusing only on the transition between the first and second pair. Note where you paused. Repeat with the second-to-third transition rather than timing every attempt.' },
      { title: 'Track understanding', body: 'Mark a case learned only when you can recognize it from several angles and explain where the pair goes. Keep difficult cases in your collection with a specific practice note.' }
    ], algorithms: [], tip: 'Turning slower can reveal more information. Raise speed gradually without bringing the pauses back.', checkpoint: 'Finish one F2L stage with a deliberate, steady pace and fewer searches.'
  }
]
