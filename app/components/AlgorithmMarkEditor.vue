<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Pencil, RotateCcw, X } from '@lucide/vue'
import type { AlgorithmMark } from '~/utils/annotations'
// @ts-ignore Pure annotation helpers shared with Node.
import { moveTokens, algorithmKey, autoMarkings, markKinds } from '~/lib/algorithm-markings.js'
const props=withDefaults(defineProps<{algorithm:string;set?:string;marks?:AlgorithmMark[];label?:string}>(),{set:'',label:'Algorithm'})
const emit=defineEmits<{'update:marks':[value:AlgorithmMark[]|null]}>()
const tokens=computed<string[]>(()=>moveTokens(props.algorithm))
const marks=computed<AlgorithmMark[]>(()=>props.marks??autoMarkings(props.algorithm,props.set) as AlgorithmMark[])
const form=reactive<AlgorithmMark>({start:0,end:1,label:'',kind:'trigger',emphasis:false,regrip:false,note:''})
const selectionStart=ref<number|null>(null), feedback=ref('')
watch(()=>algorithmKey(props.algorithm),()=>{form.start=0;form.end=Math.min(1,tokens.value.length);selectionStart.value=null;feedback.value=''})
function select(index:number){if(selectionStart.value===null){form.start=index;form.end=index+1;selectionStart.value=index}else{form.start=Math.min(selectionStart.value,index);form.end=Math.max(selectionStart.value,index)+1;selectionStart.value=null}}
function apply(){
 if(form.start<0||form.end<=form.start||form.end>tokens.value.length){feedback.value='Choose a range from the first move to the last move.';return}
 const keep=marks.value.filter(m=>m.end<=form.start||m.start>=form.end)
 emit('update:marks',[...keep,{...form,label:form.label.trim()||({trigger:'Trigger',setup:'Setup',insert:'Easy insert',rotation:'Holding angle',fingertrick:'Finger trick'}[form.kind])}].sort((a,b)=>a.start-b.start));feedback.value='Marking updated. Save the case to keep it.'
}
function remove(index:number){emit('update:marks',marks.value.filter((_,i)=>i!==index));feedback.value='Marking removed. Save the case to keep it.'}
</script>
<template>
 <div class="algorithm-marking-editor" :aria-label="`${label} markings`">
  <AlgorithmNotation :algorithm="algorithm" :set="set" :marks="marks" />
  <details><summary><Pencil :size="12" /> Edit move markings</summary>
   <p>Choose the first and last move. Label a trigger, add (setup) or [insertion] brackets, bold a group, or mark a regrip with *.</p>
   <div class="marking-move-picker"><button v-for="(move,i) in tokens" :key="i" type="button" :class="{selected:i>=form.start&&i<form.end}" :aria-pressed="i>=form.start&&i<form.end" :aria-label="`Select move ${i+1}: ${move}`" @click="select(i)"><small>{{ i+1 }}</small>{{ move }}</button></div>
   <div class="marking-form">
    <label>From move<select v-model.number="form.start" aria-label="Marking first move"><option v-for="(move,i) in tokens" :key="i" :value="i">{{ i+1 }} · {{ move }}</option></select></label>
    <label>Through move<select v-model.number="form.end" aria-label="Marking last move"><option v-for="(move,i) in tokens" :key="i" :value="i+1">{{ i+1 }} · {{ move }}</option></select></label>
    <label>Marking type<select v-model="form.kind" aria-label="Marking type"><option v-for="kind in markKinds" :key="kind" :value="kind">{{ kind }}</option></select></label>
    <label>Marking label<input v-model="form.label" maxlength="80" placeholder="Sexy, Sledge, setup…" /></label>
    <label class="marking-checkbox"><input v-model="form.emphasis" type="checkbox" /> Bold group</label><label class="marking-checkbox"><input v-model="form.regrip" type="checkbox" /> Regrip allowed *</label>
    <label class="marking-note-field">Finger-trick note<textarea v-model="form.note" rows="2" maxlength="1000" placeholder="Your grip, finger choice, or reminder" /></label>
   </div>
   <div class="marking-actions"><button type="button" class="marking-apply" @click="apply">Apply marking</button><button type="button" @click="emit('update:marks',null);feedback='Automatic markings restored.'"><RotateCcw :size="12" /> Reset markings</button></div>
   <div class="marking-saved-list"><div v-for="(mark,i) in marks" :key="`${mark.start}-${mark.end}`"><button type="button" @click="Object.assign(form,mark)">{{ mark.start+1 }}–{{ mark.end }} · {{ mark.label }}</button><button type="button" :aria-label="`Remove ${mark.label} marking`" @click="remove(i)"><X :size="13" /></button></div></div>
   <p v-if="feedback" role="status" class="marking-feedback">{{ feedback }}</p>
  </details>
 </div>
</template>
