<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Play, ArrowUpRight, Video, ListVideo, Check } from '@lucide/vue'
import { parseVideo } from '~/utils/videos'
import type { VideoChapter, TutorialVideo } from '~/utils/videos'
const props = defineProps<{ url: string; title: string; author?: string; chapters?: VideoChapter[]; related?: TutorialVideo[] }>()
const loaded = ref(false), chosen = ref(-1), chapterTime = ref<number | null>(null), thumbnailFailed = ref(false)
const current = computed(() => chosen.value < 0 ? props : props.related?.[chosen.value] || props)
const original = computed(() => parseVideo(current.value.url))
const source = computed(() => chapterTime.value !== null && original.value?.id ? parseVideo(`https://www.youtube.com/watch?v=${original.value.id}&t=${chapterTime.value}`) : original.value)
const activeChapter = computed(() => [...(current.value.chapters || [])].reverse().find(chapter => chapter.time <= (source.value?.start || 0))?.time)
const stamp = (time: number) => `${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`
function choose(index: number) { chosen.value = index; loaded.value = false; chapterTime.value = null; thumbnailFailed.value = false }
function seek(time: number) { chapterTime.value = time; loaded.value = true }
watch(() => props.url, () => choose(-1))
</script>
<template>
  <section v-if="source" class="tutorial-video" aria-label="Video tutorial">
    <div class="video-heading"><div><span class="eyebrow"><Video :size="14" /> THE VIDEO CLASSROOM</span><h3>{{ current.title }}</h3><p><span class="creator-dot" /> {{ current.author || 'Your selected tutorial' }} <span v-if="current.author === 'CubeHead'" class="creator-tag">CUBEHEAD</span></p></div><a :href="source.watch" target="_blank" rel="noopener noreferrer" aria-label="Watch tutorial on YouTube"><ArrowUpRight :size="19" /></a></div>
    <div class="video-screen"><iframe v-if="loaded" :src="source.embed" :title="current.title" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" /><button v-else type="button" class="video-play" aria-label="Play tutorial here" @click="loaded = true"><img v-if="source.id && !thumbnailFailed" :src="`https://i.ytimg.com/vi/${source.id}/hqdefault.jpg`" alt="" loading="lazy" @error="thumbnailFailed = true" /><span><Play :size="27" fill="currentColor" /></span><strong>Play tutorial here</strong><small>{{ source.start ? `Starts at ${stamp(source.start)} · ` : '' }}Watch. Pause. Try it on your cube.</small></button></div>
    <div v-if="current.chapters?.length" class="video-chapters"><div class="chapter-heading"><ListVideo :size="15" /><strong>Jump to an explanation</strong><span>{{ current.chapters.length }} chapters</span></div><div class="chapter-buttons"><button v-for="chapter in current.chapters" :key="chapter.time" type="button" :class="{ active: activeChapter === chapter.time }" :aria-pressed="activeChapter === chapter.time" @click="seek(chapter.time)"><span>{{ stamp(chapter.time) }}</span>{{ chapter.label }}</button></div></div>
    <div v-if="related?.length" class="related-videos"><span class="eyebrow">KEEP EXPLORING</span><div><button v-for="(video, index) in [{ url, title, author }, ...related]" :key="video.url" type="button" :class="{ active: chosen === index - 1 }" :aria-pressed="chosen === index - 1" @click="choose(index - 1)"><Check v-if="chosen === index - 1" :size="14" /><Play v-else :size="14" /><span>{{ video.title }}<small>{{ video.author }}</small></span></button></div></div>
    <p class="video-help">Official YouTube player · Captions and speed in player settings. <a :href="source.watch" target="_blank" rel="noopener noreferrer">Open on YouTube</a> if playback is unavailable. Cubeflow can replace this video.</p>
  </section>
</template>
