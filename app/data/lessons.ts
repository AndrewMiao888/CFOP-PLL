import { petrusLessons, rouxLessons, zzLessons } from './method-lessons'
import { f2lLessons } from './f2l-lessons'
import { twoLookLessons } from './two-look'

export type Lesson = {
  id: string
  track: 'beginner' | 'cfop' | 'roux' | 'zz' | 'petrus'
  number: string
  title: string
  short: string
  duration: string
  color: string
  intro: string
  outcome: string
  steps: { title: string; body: string }[]
  algorithms: { label: string; moves: string; note: string }[]
  tip: string
  checkpoint: string
  videoUrl?: string
  videoTitle?: string
}

export const beginnerLessons: Lesson[] = [
  {
    id: 'notation', track: 'beginner', number: '00', title: 'Meet your cube', short: 'Faces, pieces & notation', duration: '3 min', color: 'violet',
    intro: 'The six fixed centers tell you what color each face belongs to. Edges have two colors; corners have three. Keep the same front face while reading a move sequence.',
    outcome: 'You can read a short algorithm without guessing which way to turn.',
    steps: [
      { title: 'Name the faces', body: 'U is up, D is down, F is front, B is back, R is right and L is left. A letter means a quarter turn clockwise while looking directly at that face.' },
      { title: 'Read the modifiers', body: "An apostrophe reverses the turn: R′ is right counterclockwise. A 2 means a half turn: U2. Spaces separate moves." },
      { title: 'Try the four-move trigger', body: 'Do R U R′ U′ slowly, then repeat until your fingers recognize it. This tiny sequence appears throughout the tutorial.' }
    ],
    algorithms: [{ label: 'Right trigger', moves: "R U R' U'", note: 'Turn the right face, top face, then undo both.' }],
    tip: 'Clockwise is always from the point of view of the face you are turning.',
    checkpoint: 'Point to an edge, a corner and the six center pieces before moving on.'
  },
  {
    id: 'notation-guide', track: 'beginner', number: '01', title: 'Cube notation', short: 'Read every turn with confidence', duration: '6 min', color: 'violet',
    intro: 'Cube notation is a map of turns. Hold one front face, read moves left to right, and use the center stickers to keep your orientation.',
    outcome: 'You can read face turns, primes, doubles, slices, wide turns and rotations.',
    steps: [
      { title: 'Keep a fixed front', body: 'U is up, D down, F front, B back, R right and L left. A bare letter turns that face 90 degrees clockwise as you look directly at it.' },
      { title: 'Read prime and double', body: "An apostrophe means counterclockwise: R' undoes R. A 2 means a half turn: U2. Read R U R' U' as four separate turns, from left to right." },
      { title: 'Recognize middle and wide turns', body: 'M, E and S turn only a middle slice. Lower-case r or Rw turns the right two layers together; u or Uw turns the upper two. M follows the L direction.' },
      { title: 'Recognize cube rotations', body: 'x, y and z rotate the whole cube in the direction of R, U and F. After rotating, use the centers to identify the new front and top.' },
      { title: 'Practice by undoing', body: "Try R U R' U' on your cube. Undo the sequence, then try R followed by R'. A move and its inverse return to the same state." }
    ],
    algorithms: [
      { label: 'Right trigger', moves: "R U R' U'", note: 'Four moves read from left to right.' },
      { label: 'Move and inverse', moves: "R R'", note: 'Returns a solved cube to solved.' }
    ],
    tip: 'Clockwise is always from the point of view of the face being turned, even for B and D.',
    checkpoint: "Say the meaning of R, R', R2, M, r and x before moving on."
  },
  {
    id: 'finger-tricks', track: 'beginner', number: '02', title: 'Finger tricks', short: 'Smooth turns without regrips', duration: '6 min', color: 'amber',
    intro: 'Finger tricks let you turn a layer with a finger flick while the rest of your hands keep the cube stable. Smooth control comes before speed.',
    outcome: 'You can perform basic U, U2 and R turns and a right trigger without repeatedly changing your grip.',
    steps: [
      { title: 'Set a relaxed home grip', body: 'Rest both thumbs on the front face and support the back with your fingers. Keep enough pressure to control the cube, but let each layer move freely.' },
      { title: 'Flick the top layer', body: "Use an index finger to push U while the opposite hand steadies the cube. For U', flick from the other side. Practice one turn at a time until the layers line up cleanly." },
      { title: 'Turn R with the right hand', body: "Use a small right-hand wrist motion for R and reverse it for R'. Keep the left hand as an anchor so your view of the cube stays steady." },
      { title: 'Link the right trigger', body: "Do R U R' U' slowly without resetting your grip between every move. Pause after each turn to make sure the layer is aligned." },
      { title: 'Try a double flick', body: 'Use two successive finger pushes for U2 when comfortable. Finish algorithms with both thumbs near the front so the next move is easy.' }
    ],
    algorithms: [
      { label: 'Right trigger drill', moves: "R U R' U'", note: 'Start slowly; repeat when every turn is clean.' },
      { label: 'U2 control drill', moves: 'U2 U2', note: 'Two half turns return the top layer to its starting position.' }
    ],
    tip: 'Relax your hands and stop if a movement feels painful. Fast, loose turns come after accurate turns.',
    checkpoint: 'Do the right trigger three times smoothly while keeping your front face fixed.'
  },
  {
    id: 'white-cross', track: 'beginner', number: '03', title: 'Build the white cross', short: 'Four edges, matched sides', duration: '5 min', color: 'coral',
    intro: 'Make a white plus around the white center. Each white edge must also match the center color on its other face.',
    outcome: 'Four white edge stickers surround the white center and all four side colors line up.',
    steps: [
      { title: 'Find a white edge', body: 'Pick one white edge and read its second color. The second color tells you which side center it belongs above.' },
      { title: 'Line it up', body: 'Bring that edge to the top layer, turn the top until its side color matches the center, then turn that side face twice to send it to the bottom.' },
      { title: 'Repeat four times', body: 'Build the cross with white on the bottom. Before each new edge, look for a move that keeps solved edges in place.' }
    ], algorithms: [],
    tip: 'A white plus with mismatched side colors is not a solved cross. Check the side centers too.',
    checkpoint: 'White is on the bottom and each white edge touches its matching side center.'
  },
  {
    id: 'white-corners', track: 'beginner', number: '04', title: 'Finish the first layer', short: 'Place all four white corners', duration: '5 min', color: 'amber',
    intro: 'Each white corner belongs between the two side centers that match its other colors. Use a repeatable trigger to insert it.',
    outcome: 'The entire white face is solved and the bottom row of each side is one color.',
    steps: [
      { title: 'Find the home slot', body: 'Find a white corner in the top layer. Its two nonwhite colors identify the pair of side centers around its destination.' },
      { title: 'Put it above home', body: 'Turn U until the corner sits above that slot. Hold the slot at front right.' },
      { title: 'Insert and repeat', body: "Repeat R U R′ U′ until the corner drops into place. If a white corner is stuck in the bottom incorrectly, use the same trigger once to lift it out." }
    ],
    algorithms: [{ label: 'Right insertion', moves: "R U R' U'", note: 'Repeat with the target at front right.' }],
    tip: 'Finish all four moves of the trigger every time, even when the corner looks solved after three.',
    checkpoint: 'White face complete; the bottom row on every side matches its center.'
  },
  {
    id: 'middle-layer', track: 'beginner', number: '05', title: 'Solve the middle layer', short: 'Insert the four nonyellow edges', duration: '7 min', color: 'mint',
    intro: 'Only four middle-layer edges remain. Choose top-layer edges without yellow and send them into the left or right slot.',
    outcome: 'The bottom two layers are complete on all four sides.',
    steps: [
      { title: 'Find a top edge without yellow', body: 'Match its front-facing color to the front center with a U turn.' },
      { title: 'Choose left or right', body: 'The top sticker tells you whether the edge belongs beside the left center or right center.' },
      { title: 'Insert it', body: 'Use the corresponding sequence below. If a wanted edge is trapped in the middle incorrectly, insert another edge into its slot to eject it, then try again.' }
    ],
    algorithms: [
      { label: 'Insert to the right', moves: "U R U' R' U' F' U F", note: 'Front color matched, target slot on right.' },
      { label: 'Insert to the left', moves: "U' L' U L U F U' F'", note: 'Front color matched, target slot on left.' }
    ],
    tip: 'Keep white on the bottom throughout this step.',
    checkpoint: 'The bottom two rows of each side match their center colors.'
  },
  {
    id: 'yellow-cross', track: 'beginner', number: '06', title: 'Make the yellow cross', short: 'Orient top-layer edges', duration: '4 min', color: 'violet',
    intro: 'Ignore the top corners for now. Only count yellow edge stickers facing upward.',
    outcome: 'A yellow plus appears on the top face.',
    steps: [
      { title: 'Read the top pattern', body: 'You will see a dot, an L, a line or a cross. Hold the L at back-left, or hold the line horizontally.' },
      { title: 'Run the sequence', body: "Do F R U R′ U′ F′. A dot usually becomes an L or line; repeat from the new pattern." },
      { title: 'Stop at the cross', body: 'The yellow edges face up. Their side colors do not need to match yet.' }
    ],
    algorithms: [{ label: 'Orient yellow edges', moves: "F R U R' U' F'", note: 'Front turn, right trigger, undo front turn.' }],
    tip: 'Only the four top edge positions matter here. Yellow corner stickers can face any direction.',
    checkpoint: 'Yellow center and all four yellow edges face upward.'
  },
  {
    id: 'yellow-corner-position', track: 'beginner', number: '07', title: 'Place the yellow corners', short: 'Get corners into their home slots', duration: '5 min', color: 'coral',
    intro: 'A corner is in the correct position when its three colors belong between the three surrounding centers, even if yellow points sideways.',
    outcome: 'All four top corners sit in their correct locations.',
    steps: [
      { title: 'Find one correct corner', body: 'Inspect the top corners by their three colors. If one is in the right location, hold it at front right. If none are, hold any corner at front right.' },
      { title: 'Cycle the other three', body: "Do U R U′ L′ U R′ U′ L. Recheck corner positions after the full sequence." },
      { title: 'Repeat if needed', body: 'Keep a correctly positioned corner at front right and repeat until all four corners are in their homes.' }
    ],
    algorithms: [{ label: 'Corner cycle', moves: "U R U' L' U R' U' L", note: 'Check locations, not which way yellow faces.' }],
    tip: 'This step places corners. The next step twists them.',
    checkpoint: 'Each top corner has the right three colors for its location.'
  },
  {
    id: 'yellow-corner-orientation', track: 'beginner', number: '08', title: 'Turn the yellow corners', short: 'Finish the yellow face', duration: '6 min', color: 'amber',
    intro: 'Keep the cube in one orientation while you twist each unsolved top corner. The cube may look scrambled halfway through; it restores when the step is complete.',
    outcome: 'The entire top face is yellow.',
    steps: [
      { title: 'Start at front right', body: 'Keep yellow on top. Put an unoriented yellow corner at the top front right position.' },
      { title: 'Twist in complete sets', body: "Repeat R′ D′ R D until that corner has yellow on top. Always finish the full four moves." },
      { title: 'Move only the top layer', body: 'Turn U to bring another unsolved corner to top front right. Do not rotate the whole cube. Repeat for every corner, then align U.' }
    ],
    algorithms: [{ label: 'Twist one corner', moves: "R' D' R D", note: 'Repeat on one corner, then move only U to the next.' }],
    tip: 'The rest of the cube will appear disturbed during this sequence. Keep your grip and finish all corners.',
    checkpoint: 'All nine stickers on the top face are yellow.'
  },
  {
    id: 'yellow-edges', track: 'beginner', number: '09', title: 'Solve the final edges', short: 'Permute, align, celebrate', duration: '5 min', color: 'mint',
    intro: 'With the yellow face complete, only the top edge positions may be wrong. Use edge cycles until every side has a solid top row.',
    outcome: 'Every face is solid: the cube is solved.',
    steps: [
      { title: 'Find a solved side', body: 'Turn U to look for a side with a matching top row. Hold any solved side at the back. If none exists, do either edge cycle once, then inspect again.' },
      { title: 'Choose a direction', body: 'Use Ua or Ub below to cycle the three unsolved top edges. If the first direction does not solve them, use the other or repeat after realigning U.' },
      { title: 'Align the top', body: 'Finish with a U turn if needed so every side color matches its center.' }
    ],
    algorithms: [
      { label: 'Ua edge cycle', moves: "R U' R U R U R U' R' U' R2", note: 'Cycles three top edges in one direction.' },
      { label: 'Ub edge cycle', moves: "R2 U R U R' U' R' U' R' U R'", note: 'Cycles them in the other direction.' }
    ],
    tip: 'Once you can solve consistently, the CFOP track teaches how to combine steps and recognize cases faster.',
    checkpoint: 'All six faces are one color.'
  },
  {
    id: 'cube-patterns', track: 'beginner', number: '10', title: 'Make cube patterns', short: 'Checkerboard, spots & cube in cube', duration: '7 min', color: 'violet',
    intro: 'A solved cube is a blank canvas. Start each pattern from solved, keep the same front and top, and follow the moves in order.',
    outcome: 'You can make three classic decorative patterns and return to solved by reversing the moves.',
    steps: [
      { title: 'Start solved', body: 'Patterns assume all six faces are solid before the first turn. If your cube is scrambled, solve it first and choose a front and top color.' },
      { title: 'Try checkerboard', body: 'Turn each opposite face a half turn. The face centers stay put while the surrounding stickers alternate with their opposite colors.' },
      { title: 'Try four spots', body: 'Reset to solved, then run the four-spots sequence. Compare the unchanged top and bottom with the spots on four side faces.' },
      { title: 'Try cube in a cube', body: 'Reset again and follow the longer sequence slowly. A small cube shape appears tucked into one corner of the large cube.' },
      { title: 'Return to solved', body: 'Undo the pattern by reversing the sequence: read moves from right to left and replace each move by its inverse.' }
    ],
    algorithms: [
      { label: 'Checkerboard', moves: 'U2 D2 F2 B2 L2 R2', note: 'Six half turns from a solved cube.' },
      { label: 'Four spots', moves: "F2 B2 U D' R2 L2 U D'", note: 'Four side faces show a center spot.' },
      { label: 'Cube in a cube', moves: "F L F U' R U F2 L2 U' L' B D' B' L2 U", note: 'A small cube appears inside the large one.' }
    ],
    tip: 'Begin every decorative pattern from a solved cube. Write down your starting orientation so you can undo it reliably.',
    checkpoint: 'Create checkerboard and return to solved without scrambling your orientation.'
  }
]

export const cfopLessons: Lesson[] = [
  {
    id: 'cross', track: 'cfop', number: '01', title: 'Cross', short: 'Plan four edges', duration: '6 min', color: 'coral',
    intro: 'CFOP starts with the same four white edges as the beginner method, but plans them before the first turn and solves the cross on the bottom.',
    outcome: 'A matched white cross on D with fewer pauses and fewer unnecessary moves.',
    steps: [
      { title: 'Inspect before moving', body: 'Locate all four white edges and note their side colors. Try to imagine where the first two edges will land.' },
      { title: 'Solve on the bottom', body: 'Keep white on D and insert edges without flipping the cube over. Match the side color to its center as you go.' },
      { title: 'Preserve solved edges', body: 'Before each turn, ask whether it will displace an edge already in place. Use U or a temporary side turn to move pieces out of the way.' },
      { title: 'Practice planning', body: 'Scramble, inspect for 15 seconds, close your eyes and execute your planned cross. Add one planned edge at a time as you improve.' }
    ], algorithms: [],
    tip: 'Accuracy beats rushing. A cross you can execute without searching sets up a smooth F2L.',
    checkpoint: 'Four white edges are on D and all four side stickers match centers.'
  },
  {
    id: 'f2l', track: 'cfop', number: '02', title: 'First two layers', short: 'Pair corners and edges', duration: '10 min', color: 'amber',
    intro: 'F2L solves a corner and its matching middle edge together. Learn the idea first: find the pair, make the pair in U, then insert it.',
    outcome: 'Four corner-edge pairs fill the four bottom slots, leaving only the last layer.',
    steps: [
      { title: 'Find matching pieces', body: 'Choose a white corner and the edge with the same two side colors. Bring both to the top layer without breaking solved slots.' },
      { title: 'Separate before pairing', body: 'When the pieces are stuck together incorrectly, move one aside with U, open a slot with R or L, and bring the other piece up.' },
      { title: 'Pair in the top layer', body: 'Look at where the white sticker points. Use a U move and a short trigger to join corner and edge as a pair.' },
      { title: 'Insert the pair', body: "Move the pair above its home slot and use R U′ R′ or L′ U L to insert without disturbing the cross. Repeat for all four slots." }
    ],
    algorithms: [
      { label: 'Right trigger', moves: "R U R'", note: 'Opens and closes a right-hand slot.' },
      { label: 'Left trigger', moves: "L' U' L", note: 'Mirror of the right trigger.' }
    ],
    tip: 'Do not memorize 41 F2L cases at once. First understand how pieces move when a slot opens and closes.',
    checkpoint: 'The bottom two layers are solved; only the U layer remains.'
  },
  {
    id: 'oll', track: 'cfop', number: '03', title: 'Orient last layer', short: 'Make one solid top face', duration: '8 min', color: 'violet',
    intro: 'OLL turns all nine top stickers upward while preserving your completed F2L. Start with two-look OLL, then learn the 57 one-look cases at your own pace.',
    outcome: 'The top face is one color, regardless of whether the side pieces are in their final positions.',
    steps: [
      { title: 'First look: top edges', body: 'Recognize a dot, L, line or cross from the four top edges. Use F R U R′ U′ F′ for the L or line and repeat as needed from the new angle.' },
      { title: 'Second look: top corners', body: 'Identify where the yellow corner stickers point. Sune and Anti-Sune are excellent first cases; use the case library for the remaining corner patterns.' },
      { title: 'Grow into one-look OLL', body: 'Browse the 57 cases by edge shape. Learn a few at a time, mark them learned, and save the finger-friendly algorithm that works for you.' }
    ],
    algorithms: [
      { label: 'Edge orientation', moves: "F R U R' U' F'", note: 'A foundational two-look OLL move.' },
      { label: 'Sune · OLL 27', moves: "R U R' U R U2 R'", note: 'A common corner-orientation case.' },
      { label: 'Anti-Sune · OLL 26', moves: "R U2 R' U' R U' R'", note: 'The mirror corner-orientation case.' }
    ],
    tip: 'OLL only cares that yellow faces upward. Side colors can stay mixed until PLL.',
    checkpoint: 'All nine top stickers show the U-face color.'
  },
  {
    id: 'pll', track: 'cfop', number: '04', title: 'Permute last layer', short: 'Move pieces into place', duration: '8 min', color: 'mint',
    intro: 'PLL rearranges the oriented last-layer pieces. It is the final CFOP step; a small final U adjustment is called AUF.',
    outcome: 'The top pieces match all side centers and the cube is solved.',
    steps: [
      { title: 'Look for blocks and headlights', body: 'A matching pair of side stickers is a block; two same-colored corner stickers are headlights. These clues identify PLL cases.' },
      { title: 'Begin with two-look PLL', body: 'Solve corner positions first, then edge positions. T perm and the U perms are useful early algorithms.' },
      { title: 'Expand to all 21 cases', body: 'Use the library to group similar permutations, save your preferred version, then mark cases as learned.' },
      { title: 'Finish with AUF', body: 'After the PLL algorithm, turn U, U′ or U2 if needed to align all four sides.' }
    ],
    algorithms: [
      { label: 'T perm', moves: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'A useful adjacent corner swap.' },
      { label: 'Ua perm', moves: "R U' R U R U R U' R' U' R2", note: 'Cycles three top edges.' }
    ],
    tip: 'Recognition and execution are separate skills. Pause and identify the case before trying to turn quickly.',
    checkpoint: 'Every side row matches its center; finish with AUF if necessary.'
  },
  {
    id: 'case-patterns', track: 'cfop', number: '05', title: 'Recognize case patterns', short: 'Read OLL and PLL at a glance', duration: '8 min', color: 'violet',
    intro: 'Learn to name the visual clues before reaching for an algorithm. OLL reads top-facing stickers; PLL reads how the side stickers line up.',
    outcome: 'You can narrow an OLL or PLL case by shape, headlights, bars and blocks before looking in the case library.',
    steps: [
      { title: 'Start with OLL edges', body: 'Ignore corners and look at the four top edges: dot, L, line or cross. Hold the L at back-left or a line horizontally before choosing an edge-orientation move.' },
      { title: 'Add the corner silhouette', body: 'Now count yellow corners facing up. Notice whether side-facing yellow stickers make a familiar shape, such as Sune or Anti-Sune.' },
      { title: 'Scan PLL side colors', body: 'With the top face oriented, look around the four sides. Two equal corner stickers are headlights; an adjacent matching pair is a bar or block.' },
      { title: 'Use an adjustment before matching', body: 'Turn U to find the clearest recognition angle. Identify the case, run the algorithm, then use a final U adjustment (AUF) to align the cube.' },
      { title: 'Train one family at a time', body: 'Filter the OLL/PLL library by group, compare nearby diagrams, and save your own recognition note for each case.' }
    ],
    algorithms: [
      { label: 'Yellow edge pattern', moves: "F R U R' U' F'", note: 'Use the top edge silhouette to choose the setup.' },
      { label: 'Sune corner pattern', moves: "R U R' U R U2 R'", note: 'One corner faces up; inspect where the other yellow stickers point.' }
    ],
    tip: 'Say the visual clue aloud before turning. Recognition becomes faster when it has a name.',
    checkpoint: 'Pick three cases in the library and describe their top and side clues without reading the algorithm.'
  }
]

export type Track = Lesson['track']
export type MethodTrack = {
  id: Track
  name: string
  shortName: string
  monogram: string
  level: string
  focus: string
  summary: string
  guideUrl: string
  lessons: Lesson[]
}

export const methodTracks: MethodTrack[] = [
  {
    id: 'beginner', name: 'Beginner / LBL', shortName: 'Beginner', monogram: '01', level: 'Start here', focus: 'One layer at a time',
    summary: 'The layer-by-layer (LBL) method: make a cross, finish two layers, then solve the last layer in small steps.',
    guideUrl: 'https://rubiks.com/solve-guide', lessons: beginnerLessons
  },
  {
    id: 'cfop', name: 'CFOP', shortName: 'CFOP', monogram: '02', level: 'Speed path', focus: 'Cross · F2L · OLL · PLL',
    summary: 'A fast layer-based route: plan the cross, pair F2L pieces, then recognize OLL and PLL cases.',
    guideUrl: 'https://www.cube.academy/beginner-cfop', lessons: [...cfopLessons, ...f2lLessons, ...twoLookLessons]
  },
  {
    id: 'roux', name: 'Roux', shortName: 'Roux', monogram: '03', level: 'Block building', focus: 'Two blocks · CMLL · LSE',
    summary: 'Build left and right blocks, solve the top corners, then finish six edges with middle-slice turns.',
    guideUrl: 'https://tutorial.rouxers.com/beginners/beginners.html', lessons: rouxLessons
  },
  {
    id: 'zz', name: 'ZZ', shortName: 'ZZ', monogram: '04', level: 'Edge first', focus: 'EOLine · F2L · last layer',
    summary: 'Orient edges up front, build the first two layers with fewer rotations, then solve the last layer.',
    guideUrl: 'https://sites.google.com/view/zzmethod/solving/beginner', lessons: zzLessons
  },
  {
    id: 'petrus', name: 'Petrus', shortName: 'Petrus', monogram: '05', level: 'Block building', focus: '2×2×2 · 2×2×3 · EO · finish',
    summary: 'Grow a small block, orient edges before closing two layers, then position and orient the last layer.',
    guideUrl: 'https://lar5.com/cube/', lessons: petrusLessons
  }
]

export const allLessons = methodTracks.flatMap(method => method.lessons)
