<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { ArrowUpRight, Heart, SlidersHorizontal } from '@lucide/vue'

type Product = { id:string; kind:'cube'|'lube'; name:string; badge:string; note:string; image:string; url:string }
const products: Product[] = [
  { id:'pb-wr', kind:'cube', name:'PBCube WR 3×3', badge:'WR platform', note:'MoYu PBCube flagship with 20-magnet ball core, MagLev, UV finish and broad adjustment range.', image:'https://www.thecubicle.com/cdn/shop/files/PBCube_20WR_203x3_a431f110-2723-4211-b25d-ca3f602c4c30.png?v=1787675686&width=800', url:'https://www.thecubicle.com/products/pbcube-wr-3x3-20-magnet-ball-core-maglev-uv' },
  { id:'v11', kind:'cube', name:'MoYu WeiLong V11', badge:'Fast flagship', note:'20-magnet ball core, MagLev and UV coating; a quick, light-turning competition option.', image:'https://www.thecubicle.com/cdn/shop/files/MoYu_20WeiLong_20V11_203x3_20_20-Magnet_20Ball-Core_20_20MagLev_20_20UV.jpg?v=1749221408&width=800', url:'https://www.thecubicle.com/products/moyu-weilong-v11-3x3-20-magnet-ball-core-maglev-uv' },
  { id:'super-v2', kind:'cube', name:'MoYu Super WeiLong V2', badge:'Maximum tuning', note:'20-magnet ball core, adjustable corner magnets, MagLev and UV finish for premium customization.', image:'https://www.thecubicle.com/cdn/shop/files/moyusuperweilongv2m.jpg?v=1739392977&width=800', url:'https://www.thecubicle.com/products/moyu-super-weilong-3x3-v2-20-magnet-ball-core-maglev-uv' },
  { id:'stealth', kind:'lube', name:'FZ-Stealth', badge:'Fast + quiet', note:'Softens and speeds up a puzzle while reducing noise; brush applicator for controlled use.', image:'https://www.thecubicle.com/cdn/shop/files/fz-stealth-both.jpg?v=1733253189&width=800', url:'https://www.thecubicle.com/products/fz-stealth' },
  { id:'dnm', kind:'lube', name:'DNM-37', badge:'Water-based speed', note:'A few drops give a strong speed boost. Refresh when the cube begins to feel dry.', image:'https://www.thecubicle.com/cdn/shop/files/dnm3cc.jpg?v=1742504425&width=800', url:'https://www.thecubicle.com/products/dnm-37' },
  { id:'gravitas', kind:'lube', name:'Angstrom Gravitas', badge:'Control base', note:'A heavier track lube for stability and a plush, controllable feel.', image:'https://www.thecubicle.com/cdn/shop/files/angstromgravitas_1d9f20a7-6b63-426e-86db-c3d4e982fa96.jpg?v=1742504549&width=800', url:'https://www.thecubicle.com/products/angstrom-gravitas' },
  { id:'dignitas', kind:'lube', name:'Angstrom Dignitas', badge:'Piece lube', note:'Pairs with Gravitas on piece contact surfaces for a smooth, lasting Angstrom setup.', image:'https://www.thecubicle.com/cdn/shop/files/angstromdignitas.jpg?width=800', url:'https://www.thecubicle.com/products/angstrom-dignitas' },
]
const filter = ref<'all'|'cube'|'lube'>('all')
const saved = ref<string[]>([])
const visible = computed(() => filter.value === 'all' ? products : products.filter(item => item.kind === filter.value))
onMounted(() => { try { saved.value = JSON.parse(localStorage.getItem('cubeflow-gear-shortlist') || '[]') } catch {} })
watch(saved, value => { try { localStorage.setItem('cubeflow-gear-shortlist', JSON.stringify(value)) } catch {} }, { deep:true })
function toggle(id:string) { saved.value = saved.value.includes(id) ? saved.value.filter(item => item !== id) : [...saved.value, id] }
</script>

<template>
  <section class="gear-guide" aria-labelledby="gear-guide-title">
    <header><div><span class="eyebrow">GEAR GUIDE / THECUBICLE</span><h2 id="gear-guide-title">Recommended cubes & lubes</h2><p>Shortlist a setup, compare feel, then check current pricing and availability at TheCubicle.</p></div><div class="gear-filters" aria-label="Filter recommendations"><SlidersHorizontal :size="15" /><button v-for="option in ['all','cube','lube'] as const" :key="option" :class="{active:filter===option}" @click="filter=option">{{ option === 'all' ? 'All' : option === 'cube' ? 'Cubes' : 'Lubes' }}</button></div></header>
    <div class="gear-grid">
      <article v-for="item in visible" :key="item.id" class="gear-card">
        <a :href="item.url" target="_blank" rel="noopener noreferrer" class="gear-image"><img :src="item.image" :alt="item.name" loading="lazy" referrerpolicy="no-referrer" /></a>
        <div class="gear-copy"><span>{{ item.badge }}</span><h3>{{ item.name }}</h3><p>{{ item.note }}</p><div><a :href="item.url" target="_blank" rel="noopener noreferrer">View at TheCubicle <ArrowUpRight :size="14" /></a><button :class="{saved:saved.includes(item.id)}" :aria-label="saved.includes(item.id)?`Remove ${item.name} from shortlist`:`Save ${item.name} to shortlist`" :aria-pressed="saved.includes(item.id)" @click="toggle(item.id)"><Heart :size="16" :fill="saved.includes(item.id)?'currentColor':'none'" /></button></div></div>
      </article>
    </div>
    <p class="gear-tip"><strong>Setup starting point:</strong> use one control lube sparingly, then add speed one drop at a time. Never mix products inside the bottle.</p>
  </section>
</template>
