<script setup lang="ts">
import { ref } from 'vue'
import { Hand, Lightbulb, ScanEye, TriangleAlert, Pencil, Plus, RotateCcw, ArrowUp, ArrowDown, X } from '@lucide/vue'
import type { StudyBox } from '~/utils/annotations'
const props=withDefaults(defineProps<{modelValue:StudyBox[];label?:string}>(),{label:'Study boxes'})
const emit=defineEmits<{'update:modelValue':[value:StudyBox[]];reset:[]}>()
const editing=ref(false)
const icons={fingertrick:Hand,tip:Lightbulb,recognition:ScanEye,warning:TriangleAlert}
const names={fingertrick:'Finger trick',tip:'Tip',recognition:'Recognition',warning:'Check first'}
function update(index:number,change:Partial<StudyBox>){emit('update:modelValue',props.modelValue.map((b,i)=>i===index?{...b,...change}:b))}
function add(kind:StudyBox['kind']){if(props.modelValue.length>=40)return;emit('update:modelValue',[...props.modelValue,{id:`personal-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,kind,title:kind==='fingertrick'?'My finger trick':'My tip',body:'',moves:''}]);editing.value=true}
function move(index:number,delta:number){const list=props.modelValue.slice(),target=index+delta;if(target<0||target>=list.length)return;[list[index],list[target]]=[list[target]!,list[index]!];emit('update:modelValue',list)}
</script>
<template>
 <section class="study-boxes" :aria-label="label">
  <div class="study-boxes-heading"><div><span class="eyebrow">KEEP THE USEFUL DETAILS</span><h4>{{ label }}</h4></div><button type="button" :aria-expanded="editing" @click="editing=!editing"><Pencil :size="13" />{{ editing?'Finish editing boxes':'Edit boxes' }}</button></div>
  <div class="study-box-grid">
   <article v-for="(box,i) in modelValue" :key="box.id" class="study-box" :class="`study-box-${box.kind}`">
    <div class="study-box-type"><component :is="icons[box.kind]" :size="16" /><span>{{ names[box.kind] }}</span><template v-if="editing"><button type="button" :disabled="i===0" :aria-label="`Move box ${i+1} up`" @click="move(i,-1)"><ArrowUp :size="13" /></button><button type="button" :disabled="i===modelValue.length-1" :aria-label="`Move box ${i+1} down`" @click="move(i,1)"><ArrowDown :size="13" /></button><button type="button" :aria-label="`Delete box ${i+1}`" @click="emit('update:modelValue',modelValue.filter((_,j)=>j!==i))"><X :size="14" /></button></template></div>
    <template v-if="editing"><label>Box type<select :value="box.kind" :aria-label="`Box ${i+1} type`" @change="update(i,{kind:($event.target as HTMLSelectElement).value as StudyBox['kind']})"><option value="fingertrick">Finger trick</option><option value="tip">Tip</option><option value="recognition">Recognition</option><option value="warning">Check first</option></select></label><label>Title<input :value="box.title" :aria-label="`Box ${i+1} title`" maxlength="150" @input="update(i,{title:($event.target as HTMLInputElement).value})" /></label><label>Explanation<textarea :value="box.body" :aria-label="`Box ${i+1} explanation`" rows="4" maxlength="6000" @input="update(i,{body:($event.target as HTMLTextAreaElement).value})" /></label><label>Moves (optional)<input :value="box.moves" :aria-label="`Box ${i+1} moves`" maxlength="2000" @input="update(i,{moves:($event.target as HTMLInputElement).value})" /></label></template>
    <template v-else><h5>{{ box.title }}</h5><p>{{ box.body }}</p><AlgorithmNotation v-if="box.moves" :algorithm="box.moves" compact /></template>
   </article>
  </div>
  <div class="study-boxes-actions"><button type="button" :disabled="modelValue.length>=40" @click="add('fingertrick')"><Plus :size="13" /> Add finger-trick box</button><button type="button" :disabled="modelValue.length>=40" @click="add('tip')"><Plus :size="13" /> Add tip box</button><button v-if="editing" type="button" @click="emit('reset')"><RotateCcw :size="13" /> Restore default boxes</button></div>
 </section>
</template>
