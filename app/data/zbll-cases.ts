import rawCases from './zbll-cases.json' with { type: 'json' }

export const zbllFamilies = ['T', 'U', 'L', 'Pi', 'Sune', 'Anti-Sune', 'H'] as const
export type ZbllFamily = typeof zbllFamilies[number]
export type ZbllCase = { id: string; family: ZbllFamily; number: number; subgroup: string; setup: string; algorithm: string; alternatives: string[]; source: string }

export const zbllCases = rawCases as ZbllCase[]
