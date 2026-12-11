import { cubeModel, isValidAlgorithm, stickerColors } from './cube'
import type { Facelets, FaceName } from './cube'
import type { CubeCase, SlotSolution } from './case-data'
import type { AlgorithmMark, StudyBox } from './annotations'
// @ts-ignore Shared validation for saved study annotations.
import { validMarkingBook, validStudyBoxes } from '~/lib/algorithm-markings.js'
// @ts-ignore Plain JS shared with the geometry verification script.
import * as geometry from '~/lib/diagram.js'
export type DiagramArrow = { from: string; to: string; color: string; bend: number; double: boolean }
export type F2LPair = 'FR' | 'FL' | 'BR' | 'BL'
export type DiagramData = { faces: Facelets; rotation: number; arrows: DiagramArrow[]; palette: Record<string, string>; labels: boolean; focus: boolean; focusPair?: F2LPair; view?: { yaw: number; pitch: number }; style?: 'guide'; muted?: string[] }
export type CasePersonalization = { diagram: DiagramData; algorithm: string; notes: string; videoUrl: string; tutorial: string; auf?: string; setup?: string; solutions?: SlotSolution[]; markings?: Record<string,AlgorithmMark[]>; studyBoxes?: StudyBox[] }
export type DiagramCell = { id: string; face: FaceName; index: number; color: string; x: number; y: number; w: number; h: number }
export const diagramCells = geometry.diagramCells as (faces: Facelets, rotation?: number, net?: boolean, compact?: boolean) => DiagramCell[]
export const swapPieces = geometry.swapPieces as (faces: Facelets, from: string, to: string) => Facelets
export const orientPiece = geometry.orientPiece as (faces: Facelets, id: string, reverse?: boolean) => Facelets
export const toState = geometry.toState as (faces: Facelets) => ReturnType<typeof cubeModel.solved>
export const f2lGoal = geometry.f2lGoal as (faces: Facelets, algorithm: string, pair?: F2LPair) => boolean
export function newDiagram(algorithm: string): DiagramData {
  return { faces: cubeModel.facelets(cubeModel.caseState(algorithm)), rotation: 0, arrows: [], palette: {}, labels: false, focus: false }
}
export function setupDiagram(setup: string): DiagramData {
  return { faces: cubeModel.facelets(cubeModel.normalize(cubeModel.apply(cubeModel.solved(), setup))), rotation: 0, arrows: [], palette: {}, labels: false, focus: false }
}
export function caseDiagram(item: CubeCase, preferred?: string): DiagramData {
  if (item.set === 'ZBLL' && item.reference?.setup && (!preferred || preferred === item.algorithm)) return { ...setupDiagram(item.reference.setup), palette: { ...item.diagram?.palette } }
  if (item.diagram && (!preferred || preferred === item.algorithm)) return JSON.parse(JSON.stringify(item.diagram))
  return { ...newDiagram(preferred || item.algorithm), ...(item.reference ? { style: 'guide' as const, palette: { ...item.diagram?.palette } } : {}) }
}
export const guideColors: Record<string,string> = { U:'#ffff00', R:'#ee0000', F:'#0000ff', D:'#ffffff', L:'#ffa500', B:'#00bb00' }
export const pllColors: Record<string,string> = { U:'#ffff00', R:'#ffa500', F:'#00bb00', D:'#ffffff', L:'#ee0000', B:'#0000ff' }
export function validCaseExtras(value: any) {
  return (value.auf === undefined || (typeof value.auf === 'string' && /^(U|U2|U')?$/.test(value.auf)))
    && (value.markings === undefined || validMarkingBook(value.markings))
    && (value.studyBoxes === undefined || validStudyBoxes(value.studyBoxes))
    && (value.setup === undefined || (typeof value.setup === 'string' && value.setup.length < 2000 && (!value.setup || isValidAlgorithm(value.setup))))
    && (value.solutions === undefined || (Array.isArray(value.solutions) && value.solutions.length <= 100 && value.solutions.every((s: any) => s && ['FR','FL','BR','BL'].includes(s.slot) && typeof s.algorithm === 'string' && s.algorithm.length < 2000 && isValidAlgorithm(s.algorithm) && typeof s.verified === 'boolean' && (s.condition === undefined || typeof s.condition === 'string'))))
}
export function stickerLabelColor(color: string) {
  const [r, g, b] = [1,3,5].map(start => parseInt(color.slice(start, start + 2), 16))
  return (r! * .299 + g! * .587 + b! * .114) > 150 ? '#101a2b' : '#ffffff'
}
export function colorFor(cell: DiagramCell, set: string, palette: Record<string, string>, focus = false, facelets?: Facelets, focusPair: F2LPair = 'FR', style?: 'guide', muted: string[] = []) {
  const gray = style === 'guide' ? '#777777' : '#364258'
  if (set === 'OLL') return cell.color === 'U' ? palette.U || (style === 'guide' ? '#ffff00' : '#f8d45a') : palette._ || (style === 'guide' ? '#454545' : gray)
  if (muted.includes(cell.id)) return gray
  if (focus && facelets) {
    if (!geometry.pairStickerIds(facelets, focusPair).includes(cell.id) && Number(cell.id.slice(1)) !== 4) return gray
  }
  return (style === 'guide' ? { ...(set === 'PLL' ? pllColors : guideColors), ...palette } : { ...stickerColors, ...palette })[cell.color] || gray
}
export function validDiagram(value: any): value is DiagramData {
  return value && (value.style === undefined || value.style === 'guide') && (value.muted === undefined || (Array.isArray(value.muted) && value.muted.length <= 54 && value.muted.every((id: unknown) => typeof id === 'string' && /^[URFDLB][0-8]$/.test(id)))) && (value.view === undefined || (value.view && Number.isFinite(value.view.yaw) && Number.isFinite(value.view.pitch) && Math.abs(value.view.pitch) <= 75)) && (value.focusPair === undefined || ['FR','FL','BR','BL'].includes(value.focusPair)) && ['U','R','F','D','L','B'].every(f => Array.isArray(value.faces?.[f]) && value.faces[f].length === 9 && value.faces[f].every((s: unknown) => typeof s === 'string' && /^[URFDLB_]$/.test(s))) && Number.isInteger(value.rotation) && value.rotation >= 0 && value.rotation < 4 && Array.isArray(value.arrows) && value.arrows.length <= 100 && value.arrows.every((a: any) => /^[URFDLB][0-8]$/.test(a.from) && /^[URFDLB][0-8]$/.test(a.to) && /^#[\da-f]{6}$/i.test(a.color) && Number.isFinite(a.bend)) && value.palette && typeof value.palette === 'object' && Object.values(value.palette).every(c => typeof c === 'string' && /^#[\da-f]{6}$/i.test(c))
}
