export type TutorialCategory = 'Beginner' | 'CFOP' | 'Improve'
export type Difficulty = 'easy' | 'intermediate' | 'various'
export type Accent = 'yellow' | 'coral' | 'blue' | 'green' | 'purple'

export interface TutorialSeries {
  slug: string
  title: string
  category: TutorialCategory
  difficulty: Difficulty
  videos: number
  description: string
  intro: string
  accent: Accent
  sections: { title: string; body: string; move?: string }[]
}

export interface AlgorithmCollection {
  slug: string
  title: string
  category: 'Beginner' | 'F2L' | 'Last Layer'
  difficulty: Exclude<Difficulty, 'various'>
  count: number
  description: string
  set: 'F2L' | 'OLL' | 'PLL' | 'Beginner'
  twoLook?: boolean
}

export const tutorialSeries: TutorialSeries[] = [
  {
    slug: 'first-solve', title: 'First Solve', category: 'Beginner', difficulty: 'easy', videos: 1, accent: 'yellow',
    description: 'Learn how to solve the Rubik’s Cube for the very first time.',
    intro: 'No experience needed. Work through a complete first solve one small milestone at a time.',
    sections: [
      { title: 'Meet your cube', body: 'Find the six fixed centre pieces and use them to understand where every colour belongs.' },
      { title: 'Build the first layer', body: 'Make a cross, match the side colours, then place the four first-layer corners.' },
      { title: 'Finish the middle', body: 'Use the right or left insertion sequence to place each middle-layer edge.', move: "U R U' R' U' F' U F" },
      { title: 'Solve the last layer', body: 'Orient the yellow pieces, position the corners and cycle the final edges.' }
    ]
  },
  {
    slug: 'cube-notation', title: 'Cube Notation', category: 'Beginner', difficulty: 'easy', videos: 2, accent: 'blue',
    description: 'Understand how cube notation works and how to read algorithms.',
    intro: 'Learn the shared language cubers use to describe turns clearly and precisely.',
    sections: [
      { title: 'Face turns', body: 'R, L, U, D, F and B name the face you turn. A bare letter means a clockwise quarter turn.' },
      { title: 'Primes and doubles', body: 'A prime mark means counter-clockwise. A 2 means turn the face twice.', move: "R U R' U'" },
      { title: 'Wide turns and rotations', body: 'Lowercase or w notation turns two layers. x, y and z rotate the whole cube.' }
    ]
  },
  {
    slug: 'finger-tricks', title: 'Finger Tricks', category: 'Beginner', difficulty: 'easy', videos: 1, accent: 'coral',
    description: 'Learn how to turn the cube smoothly using proper finger tricks.',
    intro: 'Build comfortable turning habits before speed becomes the goal.',
    sections: [
      { title: 'Relax your grip', body: 'Hold the cube lightly enough that each layer can move without the rest of the cube shifting.' },
      { title: 'U flicks', body: 'Use an index finger for U and the opposite index finger for U prime instead of regripping.' },
      { title: 'Practice triggers', body: 'Repeat short sequences slowly, then increase speed while every turn stays controlled.', move: "R U R' U'" }
    ]
  },
  {
    slug: 'beginner-cfop', title: 'Beginner CFOP', category: 'CFOP', difficulty: 'easy', videos: 5, accent: 'purple',
    description: 'Learn the #1 speedcubing method the easiest way possible.',
    intro: 'Dip your toes into Cross, F2L, OLL and PLL—the four stages of CFOP.',
    sections: [
      { title: 'Cross', body: 'Plan and solve four bottom edges while matching their side centres.' },
      { title: 'F2L', body: 'Pair a corner with its matching edge and insert both pieces together.' },
      { title: 'OLL', body: 'Orient every last-layer sticker so the top face becomes one colour.' },
      { title: 'PLL', body: 'Move the oriented last-layer pieces into their final positions.' }
    ]
  },
  {
    slug: 'cross', title: 'Cross', category: 'CFOP', difficulty: 'intermediate', videos: 3, accent: 'green',
    description: 'Master the cross in one smooth, efficient step.',
    intro: 'View the cross as one planned step rather than four separate pieces.',
    sections: [
      { title: 'Find an efficient solution', body: 'Track all four cross edges and look for moves that help more than one piece.' },
      { title: 'Plan in inspection', body: 'Trace the complete cross before turning, beginning with simple four- and five-move solutions.' },
      { title: 'Test your cross', body: 'Solve from random scrambles without pauses, then review rotations or extra moves.' }
    ]
  },
  {
    slug: 'f2l', title: 'F2L', category: 'CFOP', difficulty: 'intermediate', videos: 6, accent: 'coral',
    description: 'Master every F2L case with smooth, fast solutions.',
    intro: 'Recognise corner-edge relationships and solve pairs intuitively from useful angles.',
    sections: [
      { title: 'Intuitive pairs', body: 'Separate, pair and insert pieces by understanding how their stickers relate.' },
      { title: 'Back-slot solutions', body: 'Reduce rotations by learning to insert pairs into the rear slots.' },
      { title: 'Awkward cases', body: 'Turn poor cases into familiar ones with a short setup.' },
      { title: 'Keyhole', body: 'Use a temporarily empty first-layer slot to place an edge efficiently.' }
    ]
  },
  {
    slug: 'last-layer', title: 'Last Layer', category: 'CFOP', difficulty: 'intermediate', videos: 3, accent: 'yellow',
    description: 'Solve the last layer fast using two-step OLL and PLL.',
    intro: 'Begin with a small two-look set, then grow toward full OLL and PLL.',
    sections: [
      { title: 'Orient edges', body: 'Recognise the dot, line and L shapes and build the yellow cross.', move: "F R U R' U' F'" },
      { title: 'Orient corners', body: 'Use the matching corner case to finish the yellow face.' },
      { title: 'Permute corners', body: 'Place the four top-layer corners in their correct locations.' },
      { title: 'Permute edges', body: 'Cycle the remaining edges and adjust the top face to finish.' }
    ]
  },
  {
    slug: 'sub-x', title: 'How to Be Sub [x]', category: 'Improve', difficulty: 'various', videos: 5, accent: 'blue',
    description: 'Learn exactly what it takes to break your next time barrier.',
    intro: 'Choose the milestone ahead of you and focus on the skill with the largest payoff.',
    sections: [
      { title: 'Build consistency', body: 'Track a rolling average and remove pauses before chasing faster turning.' },
      { title: 'Diagnose each stage', body: 'Split solves into Cross, F2L, OLL and PLL to find your biggest opportunity.' },
      { title: 'Practice deliberately', body: 'Use short focused sessions, then return to full solves to integrate the skill.' }
    ]
  },
  {
    slug: 'speed-skills', title: 'Speed Cubing Skills', category: 'Improve', difficulty: 'intermediate', videos: 4, accent: 'green',
    description: 'Build essential habits and techniques to become a faster cuber.',
    intro: 'Develop the quiet skills behind fast solves: inspection, lookahead, efficient turning and review.',
    sections: [
      { title: 'Lookahead', body: 'Turn at a sustainable speed and track the next pair while solving the current one.' },
      { title: 'Efficiency', body: 'Compare solutions by move count, rotations and how naturally they flow.' },
      { title: 'Solve review', body: 'Reconstruct solves, record recurring pauses and choose one issue for the next session.' }
    ]
  }
]

export const algorithmCollections: AlgorithmCollection[] = [
  { slug: 'beginner', title: 'Beginner Algs', category: 'Beginner', difficulty: 'easy', count: 7, description: 'A clear overview of every step in the beginner method.', set: 'Beginner' },
  { slug: '2-look-oll', title: '2 Look OLL', category: 'Last Layer', difficulty: 'easy', count: 10, description: 'Always make a yellow face in just two simple steps.', set: 'OLL', twoLook: true },
  { slug: '2-look-pll', title: '2 Look PLL', category: 'Last Layer', difficulty: 'easy', count: 6, description: 'Always finish the cube by solving the last layer in two steps.', set: 'PLL', twoLook: true },
  { slug: 'intuitive-f2l', title: 'Intuitive F2L', category: 'F2L', difficulty: 'intermediate', count: 41, description: 'Solve every F2L pair with intuitive solutions.', set: 'F2L' },
  { slug: 'full-oll', title: 'Full OLL', category: 'Last Layer', difficulty: 'intermediate', count: 57, description: 'Solve OLL in just one step by learning each case.', set: 'OLL' },
  { slug: 'full-pll', title: 'Full PLL', category: 'Last Layer', difficulty: 'intermediate', count: 21, description: 'Solve PLL in just one step by learning each case.', set: 'PLL' }
]

export const gear = [
  { name: 'Moyu Weilong Ferrocore', price: '$39.99', tag: 'The Dream 3×3', kind: 'Premium', blurb: 'A fast, stable flagship with a metal core and fine-tuned magnets.', accent: 'purple' },
  { name: 'Moyu RS3 v5 + Ball Core', price: '$24.99', tag: 'Best value', kind: 'Value', blurb: 'A light and dependable magnetic cube with generous adjustment.', accent: 'yellow' },
  { name: 'Gan 12 Maglev', price: '$58.99', tag: 'Premium GAN', kind: 'Premium', blurb: 'A quick, smooth flagship with adjustable magnets and MagLev.', accent: 'blue' },
  { name: 'Moyu Super RS3 M', price: '$9.99', tag: 'Budget pick', kind: 'Budget', blurb: 'A solid magnetic speedcube that makes an excellent first upgrade.', accent: 'coral' },
  { name: 'Gan 12 UI + PowerPod', price: '$129.99', tag: 'Smart cube', kind: 'Smart', blurb: 'Bluetooth practice with online solves and a portable charging case.', accent: 'green' }
] as const
