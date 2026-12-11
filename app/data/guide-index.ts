import type { CubeCase } from '~/utils/case-data'
export type GuideId='f2l'|'oll'|'pll'|'zbll'
export type GuideSection={id:string;title:string;page:number;summary:string;groups?:string[];aliases?:string[];caseIds?:string[];topics?:string[];planner?:boolean}
export type GuideBook={id:GuideId;title:string;subtitle:string;sections:GuideSection[]}
// Navigation and independently written study notes. Saved source pages are
// served from public/reference, including author text, artwork and credits.
export const guideBooks:GuideBook[]=[
  {id:'f2l',title:'Intuitive F2L',subtitle:'Fundamental CFOP · Cube Academy',sections:[
    {id:'cover',title:'Title & contents',page:1,summary:'The cover introduces the eight case families and links to Cube Academy’s further material.',topics:['Intuitive F2L','Fundamental CFOP','Contents','CFOP Pack','Credits and page numbering']},
    {id:'lessons',title:'F2L learning topics',page:2,summary:'Work from standard pair solutions toward back slots, alternative insertions, misplaced pieces, keyhole, and fewer rotations.',topics:['Standard F2L Solutions','Solving Pairs in the Back','Extra Must-Know Solutions','Dealing with Bad Cases','Keyhole Masterclass','F2L Fundamentals']},
    {id:'keyhole',title:'Keyhole solutions & practice',page:2,summary:'An editable companion to the keyhole learning topic: insert a corner beside its solved edge, or an edge beside its solved corner, using another unfinished slot. Explore 72 studies across all four target slots.',topics:['Corner keyhole','Edge keyhole','FR / FL / BR / BL','D setup and restoration','Working-slot conditions']},
    {id:'key',title:'Reading the case & angle key',page:2,summary:'Set up from a solved cube with blue in front and white below. The leading y move changes how you hold the cube before executing the solution. FR, FL, BR and BL name its destination slot. Parentheses group setup moves; square brackets mark an insertion. Bold moves identify a memorized sequence, and an asterisk permits a regrip.',topics:['Case name','Case setup','Visual','Solutions','Slot','Angle','Setup moves ( )','Easy insert [ ]','Bold algorithm','Regrip *','Open-slot condition','EO: edge orientation']},
    {id:'easy',title:'Easy Inserts (4)',page:3,groups:['Easy inserts'],summary:'Start with a joined pair or a short insertion. Compare the same pair from each available slot.'},
    {id:'disconnected',title:'Disconnected Pairs (10)',page:3,groups:['Disconnected pairs'],summary:'Locate the corner and edge separately, then combine them before inserting. This section continues on PDF page 4.'},
    {id:'corner',title:'Corner in Slot (6)',page:4,groups:['Corner in slot'],summary:'Track the edge while the corner occupies a slot. The keyhole marker highlights cases where an open slot can help.'},
    {id:'edge',title:'Edge in Slot (6)',page:5,groups:['Edge in slot'],summary:'Identify the inserted edge’s orientation before choosing how to connect its corner.'},
    {id:'edge-rotation',title:'Stuck edges & cube rotations',page:5,summary:'A cube rotation does not itself fix a flipped middle-layer edge. Consider changing the setup or using a front-layer turn to orient it.',topics:['Edge orientation','Rotation after setup','F / f alternatives']},
    {id:'connected',title:'Connected Pairs (10)',page:6,groups:['Connected pairs'],summary:'The pieces touch, but their relationship may need adjusting. Check open-slot requirements before using a shorter alternative.'},
    {id:'both',title:'Both Pieces in Slot (5)',page:7,groups:['Both pieces in slot'],summary:'Inspect both orientations and choose a way to extract or reconnect the pair.'},
    {id:'prevention',title:'Preventing stuck-pair cases',page:7,summary:'While solving one pair, watch whether a move can also release a badly oriented edge from another slot.',topics:['Look ahead','Release a bad edge','Preserve completed pairs']},
    {id:'wrong-edge',title:'Edge in Wrong Slot (18)',page:8,groups:['Edge in wrong slot'],summary:'These cases continue on PDF page 9. Six diagrams are shown from y2; their blue-front setups remain the starting reference.',topics:['White up','White right','White left','Diagram angle y2']},
    {id:'wrong-corner',title:'Corner in Wrong Slot (18)',page:10,groups:['Corner in wrong slot'],summary:'Find the misplaced corner and its matching edge. The last eight cases continue on PDF page 11.',topics:['White down','White left','White right']},
    {id:'next',title:'Next steps & source credits',page:11,summary:'The closing panel points to the creator’s further CFOP material. The original viewer retains the cover link, footer credits, and all printed annotations.',topics:['F2L solved','Further CFOP study','Author credits']}
  ]},
  {id:'oll',title:'How to Learn OLL in One Month',subtitle:'CubeHead · Full OLL Guide',sections:[
    {id:'cover',title:'Introduction & diagram key',page:1,summary:'Match the yellow pattern on the top and its side strips. Each entry pairs a name and algorithm with optional alternatives, trigger groupings, notes, and a learned checkbox.',topics:['Title and author','Side sticker','Name','Suggested algorithm','Secondary algorithm','Trigger brackets','Notes','Checkbox']},
    {id:'easy',title:'Easy Algs You Should Know',page:1,aliases:['T','Key','P','Ant','Breakneck','Mounted Fish',"Seein' Headlights",'Big Lightning'],summary:'Practice these short trigger combinations alongside the cases with an already oriented edge cross.'},
    {id:'edges',title:'Oriented-Edges (solved cross)',page:2,groups:['Oriented edges'],summary:'All four top edges are oriented. Read the corner stickers to distinguish the seven cases.'},
    {id:'t',title:'T-shapes (aka; PB-Breakers)',page:2,groups:['T-shapes'],summary:'Use the side stickers to separate the two T-shaped patterns.'},
    {id:'squares',title:'Squares',page:2,groups:['Squares'],summary:'Practice the right and left versions with wide turns.'},
    {id:'corners',title:'Solved Corners',page:3,groups:['Solved corners'],summary:'Keep the oriented corners in mind while working through the edge patterns.'},
    {id:'lightning',title:'Lightning Bolts',page:3,groups:['Lightning bolts'],summary:'Compare short and large patterns and their mirrored versions.'},
    {id:'p',title:'P-shapes',page:3,groups:['P-shapes'],summary:'Look at both the top shape and the yellow side strips.'},
    {id:'c',title:'C-shapes',page:4,groups:['C-shapes'],summary:'Match the side yellow stickers before starting a C-shaped case.'},
    {id:'fish',title:'Fishes',page:4,groups:['Fishes'],summary:'Recognize each fish or kite pattern from the algorithm’s starting view.'},
    {id:'l',title:'L-shapes',page:4,groups:['L-shapes'],summary:'Compare the six L-shaped cases in mirrored pairs.'},
    {id:'w',title:'W-Shapes',page:5,groups:['W-shapes'],summary:'Use the side strips to distinguish Mario and Wario.'},
    {id:'lines',title:'Lines',page:5,groups:['Lines'],summary:'A line on top is only part of the case. Check the remaining yellow stickers.'},
    {id:'knight',title:'Knight Moves',page:5,groups:['Knight moves'],summary:'Practice the four cases and their alternative holding angles.'},
    {id:'awkward',title:'Akward Shapes',page:6,groups:['Awkward shapes'],summary:'Learn these less regular shapes in small move groups. The heading follows the source spelling.'},
    {id:'dots',title:'Dot-cases',page:6,groups:['Dot cases'],summary:'With no oriented top edges, use the corner and side stickers for recognition. Every original alias and annotation is visible in the source page.'},
    {id:'calendar',title:'Calendar for Full OLL in One Month',page:7,planner:true,summary:'Use the original calendar or edit your own 28-day plan below. Separate learning sessions, targeted drills, and a weekly review.',topics:['28 days','Learn new algorithms','Trainer sessions','Review all learned cases','Completion']}
  ]},
  {id:'pll',title:'CUBEHEAD’S PLL ALGS',subtitle:'The Complete Alg-Sheet to Learn PLL as a Whole',sections:[
    {id:'cover',title:'Title & contents',page:1,summary:'This edition places two printed pages on most PDF pages. The contents, legend, and opening edge cases share PDF page 1.',topics:['Edges only','Corners only','Diagonal swap','Adjacent swap','G-perms','Overview','Practice schedules']},
    {id:'key',title:'Algorithm & recognition key',page:1,summary:'Separate the solving moves from the final AUF. The source also provides difficulty ratings, occurrence probabilities, recognition cues, notes, and completion boxes.',topics:['Checkbox','Name','Algorithm','Difficulty','Notes','Probability','AUF','Recognition']},
    {id:'edges',title:'Edges Only',page:1,groups:['Edges only'],summary:'Corners are solved; identify the edge cycle. Compare U permutations and the M-slice H and Z cases.'},
    {id:'edge-notes',title:'U-perms & M-slice finger tricks',page:1,summary:'Choose a U-permutation you can execute comfortably. When changing which hand performs M moves, check the corresponding inverse algorithm and holding angle.'},
    {id:'corners',title:'Corners Only',page:2,groups:['Corners only'],summary:'Edges are solved. Match corner blocks and headlights before executing Aa, Ab, or E.'},
    {id:'blocks',title:'Recognizing Aa, Ab & V',page:2,caseIds:['pll-Aa','pll-Ab','pll-V'],summary:'Compare the large block with the other corner colors to distinguish these three cases.'},
    {id:'adjacent',title:'Adjacent Swap',page:2,groups:['Adjacent swap'],summary:'T, F, J, and R permutations use adjacent corner swaps. The R cases continue on PDF page 3.'},
    {id:'t-ra',title:'T-perm or Ra-perm?',page:3,caseIds:['pll-T','pll-Ra'],summary:'Check the side color relationship as well as the visible bar and headlights.'},
    {id:'diagonal',title:'Diagonal Swap',page:3,groups:['Diagonal swap'],summary:'Learn the no-headlights group: Y, V, Na, and Nb.'},
    {id:'n-j',title:'N-perm or J-perm?',page:3,caseIds:['pll-Jb','pll-Na'],summary:'Compare the corners around the bars. Similar silhouettes can represent different permutations.'},
    {id:'g',title:'G-Perms',page:4,groups:['G-perms'],summary:'Locate headlights and the remaining bar. Distinguish its position before choosing Ga, Gb, Gc, or Gd.'},
    {id:'overview',title:'Overview',page:4,groups:['Edges only','Corners only','Adjacent swap','Diagonal swap','G-perms'],summary:'A compact reference for all 21 PLL cases. The source overview contains some alternative sequences; the full page remains available beside your editable cases.'},
    {id:'schedules',title:'Practice Schedules',page:5,planner:true,summary:'Choose the Easy, Moderate, or Feliks schedule and edit the daily tasks to fit your practice.',topics:['Easy','Moderate','Feliks','Learning time','Algorithm trainer','Practice days']}
  ]}
]
export function casesForSection(section:GuideSection,cases:CubeCase[],guide:GuideId){
  return cases.filter(item=>item.reference?.source===guide&&(section.groups?.includes(item.group)||section.aliases?.includes(item.reference?.alias||'')||section.caseIds?.includes(item.id)))
}
export type PlanDay={task:string;mode:'Learn'|'Drill'|'Review';done:boolean}
export function practicePlan(guide:GuideId,pace:string):PlanDay[]{
  if(guide==='oll'){
    const learn:Record<number,string>={1:'Oriented edges, T-shapes, Squares',4:'P-shapes',8:'Solved corners, Lightning bolts',11:'C-shapes, Fishes',15:'L-shapes',18:'W-shapes, Lines',22:'Knight moves, Awkward shapes',25:'Dot cases'}
    return Array.from({length:28},(_,i)=>({task:learn[i+1]||((i+1)%7===0?'Review all learned OLL cases':'Drill recognition and execution'),mode:learn[i+1]?'Learn':(i+1)%7===0?'Review':'Drill',done:false}))
  }
  const lists:Record<string,string[]>={
    Easy:['Ua','Ub','H','Z','Aa','Ab','E','T','F','Jb','Ja','Ra','Rb','Y','V','Na','Nb','Ga','Gb','Gc','Gd'],
    Moderate:['Ua, Ub','H, Z','Aa, Ab, E','Practice','T, F','Ja, Jb','Ra, Rb','Practice','Y, V','Na, Nb','Practice','Ga, Gb','Gc, Gd','Practice'],
    Feliks:['Ua, Ub, H, Z','Aa, Ab, E','T, F, Ja, Jb','Ra, Rb, Y, V','Na, Nb','Ga, Gb','Gc, Gd']
  }
  return (lists[pace]||lists.Easy!).map(task=>({task,mode:task==='Practice'?'Review':'Learn',done:false}))
}
