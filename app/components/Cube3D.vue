<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from '@lucide/vue'
import type { Facelets } from '~/utils/cube'
import { stickerColors } from '~/utils/cube'
import { colorFor, stickerLabelColor } from '~/utils/diagram'
import type { DiagramArrow, F2LPair } from '~/utils/diagram'
// @ts-ignore Shared dependency-free geometry is also used by the PDF renderer.
import { cubePolygons } from '~/lib/cube-3d.js'
const props = withDefaults(defineProps<{ faces:Facelets; label?:string; controls?:boolean; interactive?:boolean; selected?:string; labels?:boolean; focus?:boolean; focusPair?:F2LPair; arrows?:DiagramArrow[]; view?:{yaw:number;pitch:number}; move?:string; progress?:number; diagramStyle?:'guide'; muted?:string[]; lockCenters?:boolean; paintHints?:boolean; colorNames?:Record<string,string>; palette?:Record<string,string>; puzzleSize?:2|3 }>(),{label:'3D cube',arrows:()=>[],puzzleSize:3})
const emit = defineEmits<{ sticker:[id:string]; view:[value:{yaw:number;pitch:number}] }>()
const camera = ref(props.view || {yaw:35,pitch:27})
const homeView = {...(props.view || {yaw:35,pitch:27})}
const uid = useId().replace(/:/g,'')
watch(()=>props.view, value=>{if(value) camera.value={...value}}, {deep:true})
const surfaces = computed(()=>cubePolygons(props.faces,{...camera.value,move:props.move,progress:props.progress,guide:props.diagramStyle==='guide',size:props.puzzleSize}) as any[])
const paths = computed(()=>props.arrows.flatMap((arrow,index)=>{
  const from=surfaces.value.find(s=>s.id===arrow.from), to=surfaces.value.find(s=>s.id===arrow.to)
  if(!from || !to) return []
  return [{...arrow,index,d:`M${from.x},${from.y} Q${(from.x+to.x)/2-(to.y-from.y)*arrow.bend},${(from.y+to.y)/2+(to.x-from.x)*arrow.bend} ${to.x},${to.y}`}]
}))
function fill(surface:any) { return props.paintHints && surface.color==='_' ? '#dbe3eb' : surface.id ? colorFor(surface,'F2L',props.palette || (props.diagramStyle === 'guide' ? {} : stickerColors),props.focus,props.faces,props.focusPair,props.diagramStyle,props.muted) : props.diagramStyle === 'guide' ? '#161616' : '#18212d' }
function editable(id:string){return props.interactive && !!id && !(props.lockCenters && id.endsWith('4'))}
function stickerLabel(surface:any){return `${surface.id}: ${props.colorNames?.[surface.color] || (surface.color==='_'?'empty':surface.color)}${props.lockCenters && surface.index===4?', fixed center':''}`}
function setView(yaw:number,pitch:number) {camera.value={yaw:((yaw%360)+360)%360,pitch:Math.max(-75,Math.min(75,pitch))};emit('view',{...camera.value})}
let drag:{x:number;y:number;yaw:number;pitch:number;moved:boolean}|null=null
let suppressClick=false
function down(event:PointerEvent) {if(!props.controls || event.button!==0)return;drag={x:event.clientX,y:event.clientY,...camera.value,moved:false};suppressClick=false}
function movePointer(event:PointerEvent) {
  if(!drag) return
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y
  if(Math.abs(dx)+Math.abs(dy)>6) drag.moved=true
  if(drag.moved){(event.currentTarget as Element).setPointerCapture(event.pointerId);setView(drag.yaw-dx*.65,drag.pitch+dy*.5)}
}
function up(){suppressClick=!!drag?.moved;drag=null}
function choose(id:string){if(editable(id)&&!suppressClick)emit('sticker',id);suppressClick=false}
function chooseWithKey(id:string){if(editable(id))emit('sticker',id)}
</script>
<template>
  <div class="cube-3d" :class="{'cube-3d--orbit':controls}">
    <svg class="cube-3d-scene" viewBox="0 0 320 300" :role="interactive ? 'group' : 'img'" :aria-label="label" :data-yaw="camera.yaw" :data-pitch="camera.pitch" @pointerdown="down" @pointermove="movePointer" @pointerup="up" @pointercancel="up" @lostpointercapture="drag=null">
      <defs><marker v-for="arrow in paths" :key="arrow.index" :id="`${uid}-3d-${arrow.index}`" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 Z" :fill="arrow.color" /></marker></defs>
      <ellipse cx="160" cy="273" rx="85" ry="9" fill="currentColor" opacity=".07" />
      <g v-for="(surface,index) in surfaces" :key="surface.id || `body-${index}`" :data-sticker="surface.id || undefined" :tabindex="editable(surface.id) ? 0 : undefined" :role="interactive && surface.id ? 'button' : undefined" :aria-disabled="interactive && surface.id && !editable(surface.id) ? true : undefined" :aria-label="surface.id ? stickerLabel(surface) : undefined" :class="{'editable-sticker':editable(surface.id),'selected-sticker':selected&&selected===surface.id}" @click="surface.id && choose(surface.id)" @keydown.enter.prevent="surface.id && chooseWithKey(surface.id)" @keydown.space.prevent="surface.id && chooseWithKey(surface.id)">
        <polygon :points="surface.points" :fill="fill(surface)" :stroke="surface.id && selected===surface.id ? '#ffffff' : '#18212d'" :stroke-width="surface.id && selected===surface.id ? 3 : .6" stroke-linejoin="round" />
        <text v-if="surface.id && labels" :x="surface.x" :y="surface.y+3" text-anchor="middle" font-size="10" font-weight="700" :fill="stickerLabelColor(fill(surface))" pointer-events="none">{{ surface.id }}</text>
        <text v-else-if="surface.id && paintHints && (surface.color==='_' || surface.index===4)" :x="surface.x" :y="surface.y+4" text-anchor="middle" :font-size="surface.index===4?11:15" font-weight="600" :fill="stickerLabelColor(fill(surface))" :opacity="surface.index===4?.65:.3" pointer-events="none">{{ surface.index===4?surface.face:'+' }}</text>
      </g>
      <g pointer-events="none"><path v-for="arrow in paths" :key="arrow.index" :d="arrow.d" :stroke="arrow.color" stroke-width="2.5" fill="none" :marker-end="`url(#${uid}-3d-${arrow.index})`" :marker-start="arrow.double ? `url(#${uid}-3d-${arrow.index})` : undefined" /></g>
    </svg>
    <div v-if="controls" class="cube-orbit-controls" aria-label="3D view controls">
      <button type="button" aria-label="Orbit cube left" @click="setView(camera.yaw-90,camera.pitch)"><ArrowLeft :size="16" /></button>
      <button type="button" aria-label="Look above cube" @click="setView(camera.yaw,camera.pitch+35)"><ArrowUp :size="16" /></button>
      <button type="button" aria-label="Look below cube" @click="setView(camera.yaw,camera.pitch-35)"><ArrowDown :size="16" /></button>
      <button type="button" aria-label="Orbit cube right" @click="setView(camera.yaw+90,camera.pitch)"><ArrowRight :size="16" /></button>
      <button type="button" aria-label="Reset 3D view" @click="setView(homeView.yaw,homeView.pitch)"><RotateCcw :size="15" /></button>
    </div>
    <p v-if="controls" class="cube-orbit-hint">Drag to rotate · Use arrows to see every face</p>
  </div>
</template>
