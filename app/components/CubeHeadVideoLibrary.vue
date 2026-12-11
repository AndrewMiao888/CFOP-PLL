<script setup lang="ts">
import { ArrowUpRight, Play } from '@lucide/vue'
import { cubeHeadPublicLibrary } from '~/utils/videos'

const selected = ref(cubeHeadPublicLibrary[0]!)
</script>

<template>
  <section class="cubehead-library">
    <header class="cubehead-library-heading">
      <span class="eyebrow">CUBEHEAD / PUBLIC YOUTUBE LIBRARY</span>
      <h1>CubeHead videos.<br><em>All the public ones.</em></h1>
      <p>Browse the channel’s public uploads, Shorts, and public playlists. Pick a collection to play it here.</p>
    </header>

    <div class="cubehead-library-links" aria-label="Official CubeHead channel pages">
      <a href="https://www.youtube.com/@CubeHead/videos" target="_blank" rel="noopener noreferrer">Videos <ArrowUpRight :size="15" /></a>
      <a href="https://www.youtube.com/@CubeHead/shorts" target="_blank" rel="noopener noreferrer">Shorts <ArrowUpRight :size="15" /></a>
      <a href="https://www.youtube.com/@CubeHead/playlists" target="_blank" rel="noopener noreferrer">Playlists <ArrowUpRight :size="15" /></a>
    </div>

    <div class="cubehead-library-layout">
      <div class="cubehead-library-player">
        <TutorialVideo :key="selected.url" v-bind="selected" />
      </div>
      <aside class="cubehead-library-collections" aria-label="CubeHead videos and playlists">
        <div class="cubehead-library-list-heading">
          <div><span class="eyebrow">WATCH HERE</span><h2>Videos & playlists</h2></div>
          <span>{{ cubeHeadPublicLibrary.length }}</span>
        </div>
        <div class="cubehead-library-list">
          <button
            v-for="item in cubeHeadPublicLibrary"
            :key="item.url"
            type="button"
            class="cubehead-library-item"
            :class="{ active: selected.url === item.url }"
            :aria-pressed="selected.url === item.url"
            @click="selected = item"
          >
            <Play :size="15" />
            <span>{{ item.title }}<small>{{ item.author }}</small></span>
          </button>
        </div>
      </aside>
    </div>
    <p class="cubehead-library-note">Playback and availability are provided by YouTube. Private or members-only content isn’t copied or unlocked here; open a video on YouTube if embedding is unavailable.</p>
  </section>
</template>

<style scoped>
.cubehead-library{max-width:1180px;margin:6px auto 50px;color:#1b2231}
.cubehead-library-heading{margin-bottom:20px}
.cubehead-library-heading h1{margin:11px 0 12px;font-size:clamp(34px,4vw,52px);line-height:1.04}
.cubehead-library-heading h1 em{color:#8b78e4;font-style:normal}
.cubehead-library-heading p{max-width:700px;color:#7d8595;font-size:13px;line-height:1.7}
.cubehead-library-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.cubehead-library-links a{display:inline-flex;align-items:center;gap:6px;padding:9px 12px;border:1px solid #e1e4ed;border-radius:9px;background:#fff;color:#6556bf;font-size:11px;font-weight:800}
.cubehead-library-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(250px,.8fr);align-items:start;gap:18px}
.cubehead-library-player{min-width:0}
.cubehead-library-player :deep(.tutorial-video){margin:0}
.cubehead-library-collections{overflow:hidden;border:1px solid #e0e5f0;border-radius:14px;background:#fff}
.cubehead-library-list-heading{display:flex;align-items:end;justify-content:space-between;padding:17px 18px 13px;border-bottom:1px solid #edf0f5}
.cubehead-library-list-heading .eyebrow{font-size:8px}
.cubehead-library-list-heading h2{margin:5px 0 0;font-size:17px}
.cubehead-library-list-heading>span{display:grid;place-items:center;min-width:27px;height:27px;border-radius:8px;background:#f0edfc;color:#6b5ac4;font-size:10px;font-weight:800}
.cubehead-library-list{display:grid;max-height:610px;overflow:auto;padding:8px}
.cubehead-library-item{display:flex;align-items:flex-start;gap:9px;width:100%;padding:10px;border:1px solid transparent;border-radius:9px;background:#fff;color:#788196;text-align:left;font-size:10px;line-height:1.4}
.cubehead-library-item>svg{flex:none;margin-top:1px}
.cubehead-library-item span{min-width:0}
.cubehead-library-item small{display:block;margin-top:3px;color:#a1aabc;font-size:9px}
.cubehead-library-item:hover{background:#f8f7fd}
.cubehead-library-item.active{border-color:#d6d0f4;background:#f3f0ff;color:#6554b8}
.cubehead-library-note{margin:13px 0 0;color:#8b92a0;font-size:10px;line-height:1.6}
@media(max-width:850px){.cubehead-library-layout{grid-template-columns:1fr}.cubehead-library-list{max-height:360px;grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.cubehead-library{margin-top:0}.cubehead-library-heading h1{font-size:37px}.cubehead-library-list{grid-template-columns:1fr}.cubehead-library-links a{flex:1;justify-content:center}}
</style>
