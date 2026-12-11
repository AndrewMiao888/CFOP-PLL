import type { Lesson } from '~/data/lessons'
export type VideoChapter = { time: number; label: string }
export type TutorialVideo = { url: string; title: string; author: string; chapters?: VideoChapter[]; related?: TutorialVideo[] }
const yt = (id: string, title: string, chapters: [number, string][] = [], author = 'CubeHead'): TutorialVideo => ({ url: `https://www.youtube.com/watch?v=${id}`, title, author, chapters: chapters.map(([time, label]) => ({ time, label })) })
export const videos = {
  beginner: yt('PW2J8IblczM', 'Your first complete solve', [[22,'Meet the pieces'],[53,'White cross'],[144,'First layer'],[289,'Second layer'],[426,'Yellow cross'],[494,'Yellow edges'],[577,'Yellow corners'],[677,'Finish the cube']]),
  notation: yt('xG6dl84vXig', 'How to read cube moves', [[0,'Face turns'],[74,'Wide moves'],[90,'Slice turns'],[120,'Cube rotations'],[147,'Brackets'],[183,'Scrambles']]),
  notationPractice: yt('0LY0dD5Jd5I', 'Notation practice: reconstruct a solve'),
  fingers: yt('KWe4SNIMtrg', 'Finger tricks: beginner to advanced', [[27,'Basic finger tricks'],[329,'Why learn more tricks?'],[384,'Intermediate tricks'],[755,'Advanced tricks']]),
  turning: yt('__q-5MwlOiU', 'Turn faster with Matty Hiroto'),
  patterns: yt('LMOh1SISiDI', 'Cube patterns: follow along', [], 'Speedcube'),
  cfop: yt('Tvt85mW28vo', 'Understand the CFOP method'),
  cross: yt('M-vKaV2NbEo', 'Build your first CFOP cross', [[37,'What and why'],[71,'Edges in the top'],[155,'Edges in the middle'],[264,'Edges in the bottom'],[322,'Cross tips']]),
  crossExamples: yt('VDVjRDL9dtY', 'Ten beginner cross examples'),
  crossTips: yt('HDlDcRhCR0Q', 'Ten tips for a better cross'),
  optimalCross: yt('S9odhodKLk4', 'Cross examples with optimal solutions'),
  crossTest: yt('iQLnxmRMGdw', 'Test your cross recognition'),
  F2L: yt('ReOZZHscIGk', 'Learn intuitive F2L', [[26,'What is F2L?'],[80,'Basic inserts'],[191,'Apply an insert'],[244,'Bring pieces to the top'],[347,'White faces sideways'],[495,'White faces up'],[542,'Example solve']]),
  f2lExamples: yt('LjaJ3fMvAlw', 'Three F2L examples, step by step'),
  advancedF2L: yt('3tYj-9f4dA0', 'All 41 standard F2L cases', [[21,'Standard cases'],[72,'Edge orientation'],[154,'Easy inserts'],[252,'Intuitive solution formula'],[277,'Disconnected pairs'],[418,'Corner in slot'],[517,'Edge in slot'],[697,'Connected pairs'],[856,'Both pieces in slot'],[1004,'How to practice']]),
  backSlots: yt('1TzHHPJ_2HY', 'Solve F2L pairs in the back'),
  extraF2L: yt('inPonVwHQrQ', 'Extra F2L solutions to learn'),
  trickyF2L: yt('A9ZiDPC5byE', 'Work through awkward F2L cases'),
  keyhole: yt('RSMWNOwUH2s', 'Learn to use keyhole in F2L'),
  lookahead: yt('bHvoKuN-0c4', 'F2L lookahead', [], 'J Perm'),
  sub30: yt('4ULKZ1dZs04', 'Ten tips on the way to sub 30'),
  OLL: yt('6PSBaxlBqRg', '2-look OLL, from cross to yellow face', [[0,'Overview'],[48,'Line'],[67,'L / hook'],[88,'Dot'],[111,'Sune'],[133,'Anti-Sune'],[217,'H / cross 1'],[239,'Pi / cross 2'],[265,'Chameleon'],[296,'Kite'],[328,'Headlights'],[378,'Put it together']]),
  PLL: yt('ZC9nwou59ow', '2-look PLL, from headlights to solved', [[30,'Read the corners'],[53,'Y perm'],[109,'T perm'],[150,'Read the edges'],[171,'Ua perm'],[214,'Ub perm'],[247,'Slice finger tricks'],[264,'H perm'],[291,'Z perm'],[332,'Put it together']]),
  roux: { url: 'https://www.youtube.com/playlist?list=PLBHocHmPzgIjnAbNLHDycgaCP5IqiwnU9', title: 'Roux from first block to last six edges', author: 'Kian Mansour' },
  rouxFirst: yt('pj_IsOCJS3k', 'Roux: build the first block', [], 'Kian Mansour'),
  rouxSecond: yt('sfXOhSVoQHk', 'Roux: build the second block', [], 'Kian Mansour'),
  rouxCmllBeginner: yt('s86uyYftEaE', 'Roux: solve the CMLL corners', [], 'Kian Mansour'),
  rouxLse: yt('YL55b8FljnE', 'Roux: finish the last six edges', [], 'Kian Mansour'),
  rouxOverview: yt('do6PBPj-UkA', 'Roux method: two blocks, CMLL and LSE', [], 'J Perm'),
  rouxCmll: yt('ymgSn8PVCiw', 'All 42 CMLL algorithms and execution', [], 'Kian Mansour'),
  zz: { url: 'https://www.youtube.com/playlist?list=PLD9771CF83F13B110', title: 'The complete ZZ method', author: 'Phil Yu' },
  zzEoline: yt('a6tkUlkjnOE', 'ZZ: orient the edges and build EOLine', [], 'ZZ tutorial'),
  zzOverview: yt('iNSUBnWaRxo', 'ZZ method: EOLine, blocks and last layer', [], 'J Perm'),
  petrus: yt('g1gga1_2GOw', 'Petrus method for CFOP solvers', [], 'DZS RUBIKS CUBE'),
  petrusDetailed: yt('lkXK4dFRSZA', 'Petrus method: blocks, EO, F2L and last layer', [], 'Simone Santarsiero'),
  fullZBLL: yt('JaqKFIdqeGc', 'ZBLL explained', [], 'TheEliteCuber'),
  fullOLL: yt('Q947zZRYMdg', 'All 57 OLL algorithms & finger tricks', [[18,'Cross'],[160,'T'],[191,'Block'],[243,'Edges only'],[280,'Lightning'],[413,'P'],[492,'C'],[555,'Fish'],[643,'W'],[687,'Hook'],[812,'Line'],[916,'L'],[1001,'Awkward'],[1099,'Dot']]),
  fullPLL: yt('QVXKNAjl_0k', 'All 21 PLL algorithms & finger tricks', [[20,'Ua'],[55,'Ub'],[96,'H'],[124,'Z'],[163,'Aa'],[201,'Ab'],[228,'E'],[289,'T'],[331,'F'],[370,'Jb'],[413,'Ja'],[443,'Ra'],[485,'Rb'],[527,'Y'],[566,'Na'],[609,'Nb'],[654,'V'],[709,'Ga'],[740,'Gb'],[775,'Gc'],[807,'Gd']])
}
const cubeHeadPlaylist = (id: string, title: string): TutorialVideo => ({
  url: `https://www.youtube.com/playlist?list=${id}`,
  title,
  author: 'CubeHead'
})
export const cubeHeadPublicLibrary: TutorialVideo[] = [
  cubeHeadPlaylist('UU9wvQsn9VGQsX9uFWEuQW4A', 'All public uploads (videos and Shorts)'),
  videos.advancedF2L,
  videos.fullOLL,
  videos.fullPLL,
  cubeHeadPlaylist('PLqrfspOsG9B-DNSI6aS4s10atxVYqPxm9', 'F2L Masterclass Playlist [intermediate CFOP]'),
  cubeHeadPlaylist('PLqrfspOsG9B9HdFkp01xUh257W1Rz8-fy', 'CFOP Method (Beginner) — course'),
  cubeHeadPlaylist('PLqrfspOsG9B-V8yMMtbgrB6cG1o_m2gkP', 'CFOP Method (Intermediate) — course'),
  cubeHeadPlaylist('PLqrfspOsG9B-zqJu9f-45BZRamipy-q2y', 'CFOP Method (Beginner)'),
  cubeHeadPlaylist('PLqrfspOsG9B9xufGrDYqDAFKU65EkZYcF', "Rubik's Cube: Beginner Tutorials"),
  cubeHeadPlaylist('PLqrfspOsG9B8usGT-ex-RcOiC7NIWW1Nx', 'Tier Lists'),
  cubeHeadPlaylist('PLqrfspOsG9B9Mx98DloVzeC_Jv4qmZEZr', 'Unboxings'),
  cubeHeadPlaylist('PLqrfspOsG9B8NA7bJgOiBVJJE7T86Aas5', 'Cubing Battles'),
  cubeHeadPlaylist('PLqrfspOsG9B_7xw0jrlc1XcdTE8ilxAX8', 'Yoo Gang Livestreams'),
  cubeHeadPlaylist('PLqrfspOsG9B8Gjvyheuwo3F655-FCVn2O', 'I Try Your Scrambles'),
  cubeHeadPlaylist('PLqrfspOsG9B8YzrK6BbnYkkE9rWuRpjdN', 'QnA'),
  cubeHeadPlaylist('PLqrfspOsG9B-Krwvrs377ZYyHdVKHzygm', 'Cubing Challenges'),
  cubeHeadPlaylist('PLqrfspOsG9B_XPLr0iDjpvvfau-_Zo_i-', 'Reviews'),
  cubeHeadPlaylist('PLqrfspOsG9B-QA9HbV81dQkkAn23aLesl', 'Tutorials'),
  cubeHeadPlaylist('PLqrfspOsG9B98Eqf8fmJzyqGUgU4Ie7Lt', '2x2 Road to WR')
]
const at = (video: TutorialVideo, time: number): TutorialVideo => ({ ...video, url: `${video.url}&t=${time}` })
const withRelated = (video: TutorialVideo, related: TutorialVideo[]): TutorialVideo => ({ ...video, related })
export function selectedVideo(url: string, title: string): TutorialVideo {
  const id = parseVideo(url)?.id
  const known = id && Object.values(videos).find(video => parseVideo(video.url)?.id === id)
  return known ? { ...known, url, title: title || known.title } : { url, title, author: 'Your selected tutorial' }
}
export function videoForLesson(lesson: Lesson): TutorialVideo {
  if (lesson.videoUrl !== undefined) return selectedVideo(lesson.videoUrl, lesson.videoTitle || lesson.title)
  if (lesson.track === 'roux') {
    if (lesson.id === 'roux-first-block') return withRelated(videos.rouxFirst, [videos.roux, videos.rouxOverview])
    if (lesson.id === 'roux-second-block') return withRelated(videos.rouxSecond, [videos.roux, videos.rouxOverview])
    if (lesson.id === 'roux-cmll') return withRelated(videos.rouxCmllBeginner, [videos.rouxCmll, videos.roux, at(videos.OLL, 111), at(videos.PLL, 30)])
    return withRelated(videos.rouxLse, [videos.roux, videos.rouxOverview])
  }
  if (lesson.track === 'zz') {
    if (lesson.id === 'zz-last-layer') return withRelated(videos.zzOverview, [videos.zz, at(videos.OLL, 111), videos.fullPLL])
    if (lesson.id === 'zz-eoline') return withRelated(videos.zzEoline, [videos.zzOverview, videos.zz])
    return withRelated(videos.zzOverview, [videos.zz, videos.F2L])
  }
  if (lesson.track === 'petrus') {
    if (lesson.id === 'petrus-f2l') return withRelated(videos.petrus, [videos.petrusDetailed, videos.F2L])
    if (lesson.id === 'petrus-corner-position' || lesson.id === 'petrus-corner-orientation' || lesson.id === 'petrus-edge-position') return withRelated(videos.petrus, [videos.petrusDetailed, videos.OLL, videos.PLL])
    return withRelated(videos.petrus, [videos.petrusDetailed])
  }
  const beginnerTimes: Record<string, number> = { 'white-cross': 53, 'white-corners': 144, 'middle-layer': 289, 'yellow-cross': 426, 'yellow-corner-position': 577, 'yellow-corner-orientation': 577, 'yellow-edges': 494 }
  if (lesson.track === 'beginner' && beginnerTimes[lesson.id] !== undefined) {
    const video = at(videos.beginner, beginnerTimes[lesson.id]!)
    return lesson.id === 'yellow-cross' ? withRelated(video, [videos.OLL]) : lesson.id === 'yellow-edges' ? withRelated(video, [videos.PLL]) : video
  }
  if (/notation/.test(lesson.id)) return withRelated(videos.notation, [videos.notationPractice])
  if (/finger/.test(lesson.id)) return withRelated(videos.fingers, [videos.turning])
  if (/pattern/.test(lesson.id) && lesson.track === 'beginner') return videos.patterns
  if (lesson.id === 'twolook-practice') return withRelated(videos.sub30, [videos.cfop, videos.f2lExamples])
  if (/lookahead/.test(lesson.id)) return withRelated(videos.lookahead, [videos.sub30, videos.f2lExamples])
  if (lesson.id === 'f2l-advanced-slots') return withRelated(videos.backSlots, [videos.advancedF2L, videos.extraF2L, videos.keyhole])
  if (lesson.id === 'f2l-extraction') return withRelated(at(videos.advancedF2L, 418), [videos.trickyF2L, videos.keyhole])
  if (/f2l/.test(lesson.id)) {
    const starts: Record<string, number> = { 'f2l-inserts': 80, 'f2l-same': 347, 'f2l-different': 347, 'f2l-white-up': 495 }
    return withRelated(starts[lesson.id] ? at(videos.F2L, starts[lesson.id]!) : videos.F2L, [videos.f2lExamples, videos.advancedF2L, videos.backSlots, videos.extraF2L, videos.trickyF2L, videos.keyhole])
  }
  if (/oll|recognition|case-patterns/.test(lesson.id)) return withRelated(lesson.id === 'twolook-oll-corners' ? at(videos.OLL, 111) : videos.OLL, [videos.fullOLL])
  if (/pll/.test(lesson.id)) return withRelated(lesson.id === 'twolook-pll-edges' ? at(videos.PLL, 150) : videos.PLL, [videos.fullPLL])
  if (lesson.id === 'cross') return withRelated(videos.cross, [videos.crossExamples, videos.crossTips, videos.optimalCross, videos.crossTest])
  return videos.beginner
}
export function videoForCase(set: string, id?: string): TutorialVideo {
  if (id?.startsWith('keyhole-')) return videos.keyhole
  if (set === 'ZBLL') return videos.fullZBLL
  const ollTimes: Record<string, number> = { 'oll-45':48, 'oll-44':67, 'oll-27':111, 'oll-26':133, 'oll-21':217, 'oll-22':239, 'oll-24':265, 'oll-25':296, 'oll-23':328 }
  const pllTimes: Record<string, number> = { 'pll-Y':53, 'pll-T':109, 'pll-Ua':171, 'pll-Ub':214, 'pll-H':264, 'pll-Z':291 }
  if (id && ollTimes[id] !== undefined) return at(videos.OLL, ollTimes[id]!)
  if (id && pllTimes[id] !== undefined) return at(videos.PLL, pllTimes[id]!)
  if (set === 'PLL' && id) {
    const chapter = videos.fullPLL.chapters?.find(chapter => chapter.label === id.replace('pll-', ''))
    if (chapter) return at(videos.fullPLL, chapter.time)
  }
  return set === 'OLL' ? videos.fullOLL : set === 'PLL' ? videos.fullPLL : videos.advancedF2L
}
export function parseVideo(input: string): { embed: string; watch: string; id?: string; start?: number } | null {
  try {
    const url = new URL(input), host = url.hostname.replace(/^www\./, '')
    if (url.protocol !== 'https:' || !['youtube.com','youtu.be','youtube-nocookie.com','m.youtube.com'].includes(host)) return null
    const id = host === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})$/)?.[1]
    const list = url.searchParams.get('list')
    const t = url.searchParams.get('start') || url.searchParams.get('t') || '0'
    const units: Record<string, number> = {h:3600,m:60,s:1}
    const start = /^\d+$/.test(t) ? Number(t) : [...t.matchAll(/(\d+)(h|m|s)/g)].reduce((s,m) => s + Number(m[1]) * (units[m[2]!] || 0), 0)
    if (id && /^[\w-]{11}$/.test(id)) return { id, start: Math.min(start,86400), embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&start=${Math.min(start,86400)}`, watch: `https://www.youtube.com/watch?v=${id}&t=${Math.min(start,86400)}` }
    if (list && /^[\w-]{10,80}$/.test(list)) return { embed: `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`, watch: `https://www.youtube.com/playlist?list=${list}` }
    return null
  } catch { return null }
}
