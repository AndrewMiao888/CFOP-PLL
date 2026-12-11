import referenceCases from '~/data/reference-cases.json'
import keyholeData from '~/data/keyhole-cases.json'
import type { CasePreview } from './cube'
import type { DiagramData, F2LPair } from './diagram'

export const referenceSources = {
  f2l: { name: 'Cube Academy · Free F2L', pages:11, documentId:'', url: 'https://static1.squarespace.com/static/668fde52a2afec107b57bdda/t/67ed360ee9199f0eb753d663/1743599124905/Cube+Academy+Free+F2L.pdf' },
  oll: { name: 'CubeHead · Full OLL Guide', pages:7, documentId:'474888871', url: 'https://www.scribd.com/document/474888871/Full-OLL-Guide' },
  pll: { name: 'CubeHead · PLL', pages:5, documentId:'744245030', url: 'https://www.scribd.com/document/744245030/PLL-Made-By-Cubehead' }
  , zbll: { name: 'SpeedCubeDB / ZBLL', pages:118, documentId:'', url: 'https://speedcubedb.com/a/3x3/ZBLL' }
}
export type SlotSolution = { slot: F2LPair; algorithm: string; condition?: string; target?: F2LPair; verified: boolean }

export type CubeCase = {
  id: string
  set: 'OLL' | 'PLL' | 'F2L' | 'ZBLL' | 'Custom'
  number: number | null
  name: string
  group: string
  algorithm: string
  alternatives: string[]
  preview: CasePreview
  custom?: boolean
  description?: string
  diagram?: DiagramData
  keyhole?: { kind: 'corner'|'edge'; target: F2LPair; workingSlot: F2LPair; setup: string; insertion: string; bottomTurn: string; condition: string; solutions: SlotSolution[] }
  reference?: { source: keyof typeof referenceSources; page?: number; printedPage?: string; setup?: string; solutions?: SlotSolution[]; focusPair?: F2LPair; auf?: string; alternativeChecks?: boolean[]; alias?: string; order?: number; diagramAngle?: string; tags?: string[]; probability?: string }
}

export const builtInCases = referenceCases as CubeCase[]
export const keyholeCases = keyholeData as CubeCase[]
