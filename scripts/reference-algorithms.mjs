// Mathematical move sequences and case classifications checked against the
// user-selected Cube Academy / CubeHead references. No guide artwork or prose.
// F2L rows: name | practice setup | slot: solution ; slot: alternative.
export const f2lGroups = [
['Easy inserts', 3, `
Right pair|R U R' U'|FR:U R U' R';FR:U2 R U2 R';FR:R' F R F';FL:y F' L F L';FL:y U F U' F';BL:y2 U2 L U2 L';BL:y2 U L U' L';BR:y' U f R' f'
Left pair|L' U' L U|FL:U' L' U L;FL:U2 L' U2 L;FL:L F' L' F;FR:y' F R' F' R;FR:y' U' F' U F;BR:y2 U2 R' U2 R;BR:y2 U' R' U R;BL:y U' f' L f
Right insert|R U' R'|FR:R U R';FL:y F U F';BL:y2 L U L';BR:y' f R f'
Left insert|L' U L|FL:L' U' L;FR:y' F' U' F;BR:y2 R' U' R;BL:y f' L' f
`],
['Disconnected pairs', 3, `
Disconnected pair 1|R U R' U2 R U' R' U|FR:U' R U R' U2 R U' R';BL:y2 U' L U L' U' L U2 L'
Disconnected pair 2|L' U' L U2 L' U L U'|FL:U L' U' L U2 L' U L;BR:y2 U R' U' R U R' U2 R
Disconnected pair 3|R U R' U2 R U2 R' U|FR:U' R U2 R' U2 R U' R';BL:y2 U' L U2 L' U' L U2 L'
Disconnected pair 4|L' U' L U2 L' U2 L U'|FL:U L' U2 L U2 L' U L;BR:y2 U R' U2 R U R' U2 R
Disconnected pair 5|R U' R' U' R U' R' U|FR:U' R U R' U R U R';FR:U2 R U' R' U' R U R';FR~BR open:R' U R2 U R';BL:y2 U' L U L' U L U L';BL:y2 U2 L U' L' U' L U L';BL~FL open:y2 L' U L2 U L'
Disconnected pair 6|L' U L U L' U L U'|FL:U L' U' L U' L' U' L;FL:U2 L' U L U L' U' L;FL~BL open:L U' L2 U' L;BR:y2 U R' U' R U' R' U' R;BR:y2 U2 R' U R U R' U' R;BR~FR open:y2 R U' R2 U' R
Disconnected pair 7|R U R' U' R U2 R' U'|FR:U R U2 R' U R U' R';BL:y2 U L U2 L' U L U' L'
Disconnected pair 8|L' U' L U L' U2 L U|FL:U' L' U2 L U' L' U L;BR:y2 U' R' U2 R U' R' U R
Disconnected pair 9|R U' R' U2 R U R'|FR:U2 R U R' U R U' R';FR:R U' R' U2 R U R';BL:y2 U2 L U L' U L U' L';BL:y2 L U' L' U2 L U L'
Disconnected pair 10|L' U' L U L' U L U2|FL:U2 L' U' L U' L' U L;FL:L' U L U2 L' U' L;BR:y2 U2 R' U' R U' R' U R;BR:y2 R' U R U2 R' U' R
`],
['Corner in slot', 4, `
Corner in slot 1|R U' R' F R' F' R U|FR:U' R' F R F' R U R';FL:y U' L' U L F' L F L';BL:y2 U' f' L f U L U' L';BL:y2 L U' L' U' L U' L' U L U L';BR:y' U' R' U R U f R' f'
Corner in slot 2|L' U L F' L F L' U'|FL:U L F' L' F L' U' L;FR:y' U R U' R' F R' F' R;BR:y2 U f R' f' U' R' U R;BR:y2 R' U R U R' U R U' R' U' R;BL:y U L U' L' U' f' L f
Corner in slot 3|R U R' U' R U R'|FR:R U' R' U R U' R';BL:y2 L U' L' U L U' L'
Corner in slot 4|L' U' L U L' U' L|FL:L' U L U' L' U L;BR:y2 R' U R U' R' U R
Corner in slot 5|R U' R' U R U' R'|FR:R U R' U' R U R';FL:y L F' L' F U L' U' L;BL:y2 L U L' U' L U L'
Corner in slot 6|L' U L U' L' U L|FL:L' U' L U L' U' L;FR:y' R' F R F' U' R U R';BR:y2 R' U' R U R' U' R
`],
['Edge in slot', 5, `
Edge in slot 1|R U' R' U R U' R' U R U' R'|FR:U R U' R' U R U' R' U R U' R';FL:y U' L' U L U' L' U L U' L' U L;BL:y2 L U L' U' L U L' U' L U L';BR:y' R' U' R U R' U' R U R' U' R
Edge in slot 2|R U R' F R' F' R U|FR:U' R' F R F' R U' R';FR:R U' R' d R' U R;FL:y U L F' L' F L' U L;FL:y L' U L d' L U' L';BL:y2 L U' L' U f' L f;BR:y' R' U R U' f R' f'
Edge in slot 3|R U R' U2 R U R' U|FR:U' R U' R' U2 R U' R';FL:y U' L' U' L U2 L' U' L;FL:y U L' U2 L U' L' U' L;BL:y2 U' L U' L' U' L U2 L';BR:y' U' R' U' R U2 R' U' R;BR:y' U R' U2 R U' R' U' R
Edge in slot 4|R U' R' U2 R U' R' U'|FR:U R U R' U2 R U R';FR:U' R U2 R' U R U R';FL:y U L' U L U2 L' U L;BL:y2 U L U L' U2 L U L';BL:y2 U' L U2 L' U L U L';BR:y' U R' U R U R' U2 R
Edge in slot 5|F' U F U' R U' R' U|FR:U2 R U R' F R' F' R;FL:y U2 F U F' U' L' U L;BL:y2 U2 L U L' U' f' L f;BR:y' U2 f R f' U' R' U R
Edge in slot 6|R U' R' U F' U F U'|FR:U2 F' U' F U R U' R';FL:y U2 L' U' L F' L F L';BL:y2 U2 f' L' f U L U' L';BR:y' U2 R' U' R U f R' f'
`],
['Connected pairs', 6, `
Connected pair 1|R' U' R2 U' R2 U2 R|FR:R U' R' U R U' R' U2 R U' R';FR~BR open:R' U2 R2 U R';BL:y2 L' U2 L2 U L2 U L;BL~FL open:y2 L' U2 L2 U L'
Connected pair 2|L U L2 U L2 U2 L'|FL:L' U L U' L' U L U2 L' U L;FL~BL open:L U2 L2 U' L;BR:y2 R U2 R2 U' R2 U' R';BR~FR open:y2 R U2 R2 U' R
Connected pair 3|R U' R' U' R U R' U|FR:U' R U' R' U R U R';BL:y2 U' L U' L' U L U L'
Connected pair 4|L' U L U L' U' L U'|FL:U L' U L U' L' U' L;BR:y2 U R' U R U' R' U' R
Connected pair 5|R U' R' U2 F' U' F|FR:R U R' U2 R U' R' U R U' R';FR~BR open:U' R' U R U' R U R';FL:y L' U L U2 F U F';BL:y2 U2 L U L' U' L U2 L' U L U L';BL:y2 f' L f U2 L U L';BL~FL open:y2 U' L' U L U' L U L';BR:y' R' U R U2 f R f'
Connected pair 6|L' U L U2 F U F'|FL:L' U' L U2 L' U L U' L' U L;FL~BL open:U L U' L' U L' U' L;FR:y' R U' R' U2 F' U' F;BR:y2 U2 R' U' R U R' U2 R U' R' U' R;BR:y2 f R' f' U2 R' U' R;BR~FR open:y2 U R U' R' U R' U' R;BL:y L U' L' U2 f' L' f
Connected pair 7|R U' R' U R U2 R'|FR:R U2 R' U' R U R';BL:y2 L U2 L' U' L U L'
Connected pair 8|L' U L U' L' U2 L|FL:L' U2 L U L' U' L;BR:y2 R' U2 R U R' U' R
Connected pair 9|R U' R' F' U' F R U' R'|FR:U R U' R' U' R U' R' U R U' R';FL:y U L' U' L2 F' L' F L' U L;BL:y2 L U L' U2 L U L' U' L U L'
Connected pair 10|L' U L F U F' L' U L|FL:U' L' U L U L' U L U' L' U L;FR:y' U' R U R2 F R F' R U' R';BR:y2 R' U' R U2 R' U' R U R' U' R
`],
['Both pieces in slot', 7, `
Pieces in slot 1|R U' R' U R U2 R' U R U' R'|FR:R U' R' U' R U R' U2 R U' R';FL:y L' U L U' L' U2 L U' L' U L;BL:y2 L U L' U' L U2 L' U' L U L';BR:y' R' U' R U2 R' U R U' R' U' R
Pieces in slot 2|R U' R' U' R U R' U2 R U' R'|FR:R U' R' U R U2 R' U R U' R';FL:y L' U L U L' U' L U2 L' U L;BL:y2 L U L' U2 L U' L' U L U L';BR:y' R' U' R U R' U2 R U R' U' R
Pieces in slot 3|R U' R' F' L' U2 L F|FR:R U' R' U' R U' R' d R' U' R;FR~BR open:R U' R2 U' R y L' U' L;FL:y L' U' L U L' U L U2 y L U L';BL:y2 f' L f U2 L U L' U L U' L';BR:y' f R' f' U R' U' R U' R' U' R
Pieces in slot 4|F' L' U2 L F R U R'|FR:R U R' U' R U' R' U2 y' R' U' R;FL:y L' U L U L' U L d' L U L';FL~BL open:y L' U L2 U L' y' R U R';BL:y2 f' L f U' L U L' U L U L';BR:y' f R' f' U2 R' U' R U' R' U R
Pieces in slot 5|R2 U2 F R2 F' U2 R' U R'|FR:R U' R' d R' U2 R U R' U2 R;FR~BR open:R' F R F' R' U2 R2 U R';FL:y L' U L d' L U2 L' U' L U2 L';FL~BL open:y L F' L' F L U2 L2 U' L;BL:y2 f' L f U' L U2 L' U' L U2 L';BR:y' f R' f' U R' U2 R U R' U2 R
`],
['Edge in wrong slot', 8, `
White up 1|R U R2 U' R U|FR:U' R' U R2 U' R';BL:y2 U' L' U L2 U' L'
White up 2|L' U' L2 U L' U'|FL:U L U' L2 U L;BR:y2 U R U' R2 U R
White up 3|S R' S' U R' U' R U2|FL:y R' F R2 U' R' U2 F';BL:y2 U2 L F' L' F L U L'
White up 4|S' L S U' L U L' U2|FR:y' L F' L2 U L U2 F;BR:y2 U2 R' F R F' R' U' R
White up 5|R2 u R2 u' R2 U2|FR:L U L' U' L U L' U R U R';FL:y R' U' R U R' U' R U' L' U' L;BL:y2 U R U' R' U R U' R' L U2 L';BR:y' U' L' U L U' L' U L R' U2 R
White up 6|F' L U L' F|FR:L U' L' d' L' U L;BL:y2 L F' U F L';BR:y' R' F U' F' R
White right 1|R U' R2 U R|FR:R' U' R2 U R';BL:y2 L' U' L2 U L'
White left 1|L' U L2 U' L'|FL:L U L2 U' L;BR:y2 R U R2 U' R
White right 2|F D R' D' F'|FR:R' U R d' L' U L;FR:F D R D' F';FL:y R F U F' R';BL:y2 F L U L' F';BR:y' L U L' U' f R f';BR:y' R u R u' R'
White left 2|F' D' L D F|FL:L' U' L d R U' R';FL:F' D' L' D F;FR:y' L' F' U' F L;BR:y2 F' R' U' R F;BL:y R' U' R U f' L' f;BL:y L' u' L' u L
White right 3|R U R' L' U L U|FR:U' L' U' L R U' R';FL:y U2 L' U' L2 U L2 U' L;BL:y2 U' R' U' R L U' L';BR:y' U2 R' U' R2 U R2 U' R
White left 3|L' U' L R U' R' U'|FL:U R U R' L' U L;FR:y' U2 R U R2 U' R2 U R';BR:y2 U L U L' R' U R;BL:y U2 L U L2 U' L2 U L'
White right 4|R U' R' F U2 F'|FR:F U2 F' R U R';FR:U2 L' U L y' R' U2 R;FL:y L U2 L' F U F';BL:y2 U2 R' U R U f' L f;BR:y' R U2 R' f R' f'
White left 4|L' U L F' U2 F|FL:F' U2 F L' U' L;FL:U2 R U' R' y L U2 L';FR:y' R' U2 R F' U' F;BR:y2 U2 L U' L' U' f R' f';BL:y L' U2 L f' L f
White right 5|R U' R' L U' L' U'|FR:U L U L' R U R';FR:U' L U2 L' U' R U R';FL:y U R' U R L' U L;BL:y2 U R U R' L U L';BL:y2 U' R U2 R' U' L U L';BR:y' U L' U L R' U R
White left 5|R U R' L U L' U|FR:U' L U' L' R U' R';FL:y U' R' U' R L' U' L;FL:y U R' U2 R U L' U' L;BL:y2 U' R U' R' L U' L';BR:y' U' L' U' L R' U' R;BR:y' U L' U2 L U R' U' R
White right 6|F' L U L' U' F U2|FR:U2 F' U L U' L' F;FL:y U R' U' R U F U F';FL:y U2 R' F U F' R;BL:y2 U F' U' F U L U L';BL:y2 U2 F' L U L' F;BR:y' U L' U' L d L U L';BR:y' U2 L' B U B' L
White left 6|L F' U F L' U2|FR:U' L U L' d' L' U' L;FR:U2 L F' U' F L';FL:y U' f R f' U' L' U' L;FL:y U2 F U' R' U R F';BL:y2 U' R U R' d' R' U' R;BL:y2 U2 R B' U' B R';BR:y' U' F U F' U' R' U' R;BR:y' U2 F R' U' R F'
`],
['Corner in wrong slot', 10, `
White down 1|R' U2 R U' R U R' U2|BR:U2 R U' R' U R' U2 R;BR:R U2 R' U R' U' R;FL:y2 U2 L U' L' U2 L' U L;FL:y2 L U2 L' U L' U' L
White down 2|L U2 L' U L' U' L U2|BL:U2 L' U L U' L U2 L';BL:L' U2 L U' L U L';FR:y2 U2 R' U R U2 R U' R';FR:y2 R' U2 R U' R U R'
White down 3|L' U' L R U R' U2|FL:U2 R U' R' L' U L;BR:y2 U2 L U L' R' U' R
White down 4|R U R' L' U' L U2|FR:U2 L' U L R U' R';BL:y2 U2 R' U' R L U L'
White down 5|F' L U' L' U2 F U|BL:U' F' U F L U2 L';BL:R U' R' U R U R' L U L';BR:y U' L' U L U' f R' f';FR:y' U R' U2 R F U F'
White down 6|F R' U R U2 F' U'|BR:U F U' F' R' U2 R;BR:U' L' U L U' L' U' L R' U' R;BL:y' U R U' R' U f' L f;FL:y U' L U2 L' F' U' F
White left 1|R' U R U R U R' U|BR:U' R U' R' U' R' U' R;BR:U F U' F' R' U' R;FR:y U L' U' L F' U' F;FL:y2 U' L U' L' U' L' U' L;BL:y' U R' U' R f' L f
White right 1|L U' L' U' L' U' L U'|BL:U L' U L U L U L';BL:U' F' U F L U L';FL:y' U' R U R' F U F';FR:y2 U R' U R U R U R';BR:y U' L U L' f R' f'
White left 2|L' U L U' R U R' U|FL:U' R U' R' U L' U' L;BL:y U F' L F L' U' L U2 L';BR:y2 U' L U' L' U R' U' R
White right 2|R U' R' U L' U' L U'|FR:U L' U L U' R U R';BR:y' U' F R' F' R U R' U2 R;BL:y2 U R' U R U' L U L'
White left 3|L U2 L' R U R'|BL:R U' R' L U2 L';BR:y L' U' L f R' f';FR:y2 L U' L' R U2 R';FL:y' R' U' R F U' F'
White right 3|R' U2 R L' U' L|BR:L' U L R' U2 R;BL:y' R U R' f' L f;FL:y2 R' U R L' U2 L;FR:y L U L' F' U F
White left 4|S R S'|BR:R U' R' f R' f';BR:S R' S';FR:y L' U' L U R U R';FL:y2 S' L' S;BL:y' R' U' R U L U' L'
White right 4|S' L' S|BL:L' U L f' L f;BL:S' L S;FL:y' R U R' U' L' U L;FR:y2 S R S';BR:y L U L' U' R' U R
White left 5|L F' L' F U' R U R'|BL:y L' U' L2 U2 L';FR:y' R' U' R2 U2 R'
White right 5|R' F R F' U L' U' L|BR:y' R U R2 U2 R;BL:y2 L U L2 U2 L
White left 6|L U2 L' F R' F' R U'|BL:U R' F R F' L U2 L';BR:y U2 L' U2 L R' U' R;BR:y U L' U' L U' R' U' R;FL:y' U2 R' U2 R L' U' L;FL:y' U R' U' R U' L' U' L
White right 6|R' U2 R F' L F L' U|BR:U' L F' L' F R' U2 R;BL:y' U2 R U2 R' L U L';BL:y' U' R U R' U L U L';FR:y2 L U2 L' R U R';FR:y U' L U L' U R U R'
`]
]

// OLL: group / recognition alias / main algorithm / alternatives.
export const ollRows = `
Oriented edges|Sune|R U R' U R U2 R'|y' R' U2 R U R' U R
Oriented edges|Anti-Sune|R U2 R' U' R U' R'|y' R' U' R U' R' U2 R
Oriented edges|Cross|R U2 R' U' R U R' U' R U' R'|y R U R' U R U' R' U R U2 R'
Oriented edges|Bruno|R U2 R2 U' R2 U' R2 U2 R
Oriented edges|Chameleon|r U R' U' r' F R F'
Oriented edges|Headlights|R2 D R' U2 R D' R' U2 R'|y2 R2 D' R U2 R' D R U2 R
Oriented edges|Bowtie|F' r U R' U' r' F R
T-shapes|T|F R U R' U' F'
T-shapes|Key|R U R' U' R' F R F'
Squares|Righty-Square|r U2 R' U' R U' r'
Squares|Lefty-Square|r' U2 R U R' U r
Solved corners|Arrow|r U R' U' M U R U' R'
Solved corners|H|R U R' U' M' U R U' r'
Lightning bolts|Lightning|r U R' U R U2 r'|y2 l' U' L U' L' U2 l
Lightning bolts|Reverse Lightning|r' U' R U' R' U2 r
Lightning bolts|Downstairs|r' R2 U R' U R U2 R' U M'
Lightning bolts|Upstairs|M' R' U' R U' R' U2 R U' M
Lightning bolts|Big Lightning|R' F R U R' U' F' U R|y2 R U R' F' U' F U R U2 R'
Lightning bolts|Lefty Big Lightning|L F' L' U' L U F U' L'
P-shapes|P|f R U R' U' f'|y2 F U R U' R' F'
P-shapes|Inverse P|f' L' U' L U f|y R' U' F' U F R
P-shapes|Couch|R' U' F U R U' R' F' R|S R U R' U' R' F R f'
P-shapes|Anti-Couch|R U B' U' R' U R B R'
C-shapes|Seein' Headlights|R' U' R' F R F' U R
C-shapes|City|R U R' U' B' R' F R F' B|R U R2 U' R' F R U R U' F'
Fishes|Mounted Fish|F R U' R' U' R U R' F'
Fishes|Fish Salad|R U2 R2 F R F' R U2 R'
Fishes|Kite|R U R' U' R' F R2 U R' U' F'
Fishes|Anti-Kite|R U R' U R' F R F' R U2 R'
L-shapes|Breakneck|F R U R' U' R U R' U' F'
L-shapes|Anti-Breakneck|R' U' R' F R F' R' F R F' U R|F' L' U' L U L' U' L U F
L-shapes|Frying Pan|r' U' R U' R' U R U' R' U2 r
L-shapes|Anti-Frying Pan|r U R' U R U' R' U R U2 r'
L-shapes|Front Squeezy|r' U r2 U' r2 U' r2 U r'
L-shapes|Back Squeezy|r U' r2 U r2 U r2 U' r
W-shapes|Mario|R U R' U R U' R' U' R' F R F'
W-shapes|Wario|R' U' R U' R' U R U l U' R' U x|y2 L' U' L U' L' U L U L F' L' F
Lines|Ant|f R U R' U' R U R' U' f'|y2 F U R U' R' U R U' R' F'
Lines|Rice Cooker|R U R' U R U' y R U' R' F'|R' U' R U' R' U y' R' U R B
Lines|Streetlights|r U r' U R U' R' U R U' R' r U' r'|r' U' r U' R' U R U' R' U R r' U r
Lines|Highway|R U2 R2 U' R U' R' U2 F R F'|y R' F R U R U' R2 F' R2 U' R' U R U R'
Knight moves|Squeegee|r' U' r R' U' R U r' U r|y2 l' U' l L' U' L U l' U l
Knight moves|Anti-Squeegee|r U r' R U R' U' r U' r'
Knight moves|Gun|F U R U' R2 F' R U R U' R'|r U' r' U' r U r' F' U F
Knight moves|Anti-Gun|R' F R U R' F' R F U' F'|r' U r U r' U' r y R U' R'
Awkward shapes|Poodle|R U R' U R U2 R' F R U R' U' F'
Awkward shapes|Anti-Poodle|R' U' R U' R' U2 R F R U R' U' F'
Awkward shapes|WTF|r2 D' r U r' D r2 U' r' U' r|y R U R' U' R U' R' F' U' F R U R'
Awkward shapes|Anti-WTF|F U R U2 R' U' R U2 R' U' F'
Dot cases|Blank|R U2 R2 F R F' U2 R' F R F'
Dot cases|Zamboni|F R U R' U' F' f R U R' U' f'|y r U r' U2 R U2 R' U2 r U' r'
Dot cases|Slash|R U R' U R' F R F' U2 R' F R F'
Dot cases|X / Super lip|M U R U R' U' M2 U R U' r'
Dot cases|Bunny|M U R U R' U' M' R' F R F'|y R U2 R2 F R F' U2 M' U R U' r'
Dot cases|Crown|r U R' U R U2 r' r' U' R U' R' U2 r
Dot cases|Dot / left setup|f R U R' U' f' U' F R U R' U' F'
Dot cases|Dot / right setup|f R U R' U' f' U F R U R' U' F'
`

// PLL includes the guide's final AUF separately from its algorithm.
// Color orientations read from each functional diagram, with yellow on U.
export const pllColorTurns = { Ua:0, Ub:2, H:2, Z:3, Aa:2, Ab:2, E:2, T:2, F:2, Ja:1, Jb:2, Ra:2, Rb:2, Y:2, V:2, Na:2, Nb:2, Ga:3, Gb:3, Gc:1, Gd:2 }
export const pllRows = `
Edges only|Ua|R U R' U R' U' R2 U' R' U R' U R|U2
Edges only|Ub|R' U R' U' R' U' R' U R U R2|
Edges only|H|M2 U' M2 U2 M2 U' M2|
Edges only|Z|M' U' M2 U' M2 U' M' U2 M2|U'
Corners only|Aa|x R' U R' D2 R U' R' D2 R2 x'|
Corners only|Ab|x R2 D2 R U R' D2 R U' R x'|
Corners only|E|x' R U' R' D R U R' D' R U R' D R U' R' D' x|
Adjacent swap|T|R U R' U' R' F R2 U' R' U' R U R' F'|
Adjacent swap|F|R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R|
Adjacent swap|Ja|R' U L' U2 R U' R' U2 R L|U
Adjacent swap|Jb|R U R' F' R U R' U' R' F R2 U' R'|
Adjacent swap|Ra|R U' R' U' R U R D R' U' R D' R' U2 R'|
Adjacent swap|Rb|R' U2 R U2 R' F R U R' U' R' F' R2|
Diagonal swap|Y|F R U' R' U' R U R' F' R U R' U' R' F R F'|
Diagonal swap|V|R' U R' U' y R' F' R2 U' R' U R' F R F|
Diagonal swap|Na|R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'|
Diagonal swap|Nb|R' U R U' R' F' U' F R U R' F R' F' R U' R|
G-perms|Ga|R2 U R' U R' U' R U' R2 D U' R' U R D'|
G-perms|Gb|D R' U' R U D' R2 U R' U R U' R U' R2|
G-perms|Gc|R2 F2 R U2 R U2 R' F R U R' U' R' F R2|
G-perms|Gd|R U R' U' D R2 U' R U' R' U R' U R2 D'|
`
