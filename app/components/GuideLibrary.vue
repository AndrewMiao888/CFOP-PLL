<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { ArrowRight, BookOpen, Check, Download, ExternalLink, FileText, Pencil, RotateCcw } from '@lucide/vue'
import { guideBooks, casesForSection, practicePlan } from '~/data/guide-index'
import type { GuideId, PlanDay } from '~/data/guide-index'
import { builtInCases, referenceSources } from '~/utils/case-data'
import type { CubeCase } from '~/utils/case-data'
import type { CasePersonalization } from '~/utils/diagram'
import type { StudyBox } from '~/utils/annotations'
import { sectionStudyBoxes } from '~/data/study-boxes'
import { downloadCasesPdf } from '~/utils/pdf'
// @ts-ignore Shared validation and algorithm identity.
import { validStudyBoxes } from '~/lib/algorithm-markings.js'
const props=defineProps<{cases:CubeCase[];personalizations:Record<string,CasePersonalization>;preferred:Record<string,string>;learned:string[];guideOnly?:GuideId;pdfUrls?:Partial<Record<GuideId,string>>}>()
const emit=defineEmits<{openCase:[id:string];learn:[id:string]}>()
const startingGuide=props.guideOnly||'f2l'
const firstSection=(id:GuideId)=>id==='pll'?'edges':'easy'
const guide=ref<GuideId>(startingGuide), activeTab=ref<GuideId|'sequences'>(startingGuide), sectionId=ref(props.guideOnly?firstSection(startingGuide):'cover'), mode=ref<'study'|'original'>('study'), pace=ref('Easy')
const ready=ref(false), saveStatus=ref('Saved on this device')
type SectionDraft={title:string;summary:string;notes:string}
const sectionDrafts=reactive<Record<string,SectionDraft>>(Object.fromEntries(guideBooks.flatMap(b=>b.sections.map(s=>[`${b.id}:${s.id}`,{title:s.title,summary:s.summary,notes:''}]))))
const titles=reactive<Record<string,{title:string;subtitle:string}>>(Object.fromEntries(guideBooks.map(b=>[b.id,{title:b.title,subtitle:b.subtitle}])))
const plans=reactive<Record<string,PlanDay[]>>({'oll:month':practicePlan('oll','month'),...Object.fromEntries(['Easy','Moderate','Feliks'].map(p=>[`pll:${p}`,practicePlan('pll',p)]))})
const boxes=reactive<Record<string,StudyBox[]>>({})
const book=computed(()=>guideBooks.find(b=>b.id===guide.value)!)
const section=computed(()=>book.value.sections.find(s=>s.id===sectionId.value)||book.value.sections[0]!)
const draft=computed(()=>sectionDrafts[`${guide.value}:${section.value.id}`]!)
const sectionBoxes=computed({get:()=>boxes[`${guide.value}:${section.value.id}`]??sectionStudyBoxes(guide.value,section.value.id),set:value=>{boxes[`${guide.value}:${section.value.id}`]=value}})
function resetBoxes(){delete boxes[`${guide.value}:${section.value.id}`]}
const title=computed(()=>titles[guide.value]!)
const source=computed(()=>({...referenceSources[guide.value],url:props.pdfUrls?.[guide.value]||referenceSources[guide.value].url}))
const sectionCases=computed(()=>casesForSection(section.value,builtInCases,guide.value).map(item=>props.cases.find(c=>c.id===item.id)||item))
const plan=computed(()=>plans[guide.value==='oll'?'oll:month':`pll:${pace.value}`]!)
function chooseGuide(id:GuideId){if(guide.value!==id)sectionId.value='cover';guide.value=id;activeTab.value=id}
watch(()=>props.guideOnly,id=>{if(!id)return;guide.value=id;activeTab.value=id;sectionId.value=firstSection(id);mode.value='study'})
function restoreSection(){Object.assign(draft.value,{title:section.value.title,summary:section.value.summary,notes:''})}
function restorePlan(){plans[guide.value==='oll'?'oll:month':`pll:${pace.value}`]=practicePlan(guide.value,pace.value)}
function downloadGuideCases(){return downloadCasesPdf(props.cases.filter(item=>item.reference?.source===guide.value),props.preferred,props.personalizations)}
watch([sectionDrafts,titles,plans,boxes],()=>{
  if(!ready.value)return
  try{localStorage.setItem('cubeflow-guides-v1',JSON.stringify({sections:sectionDrafts,titles,plans,boxes}));saveStatus.value='Saved on this device'}catch{saveStatus.value='Storage unavailable; keep this page open to retain edits'}
},{deep:true})
onMounted(()=>{
  try{
    const saved=JSON.parse(localStorage.getItem('cubeflow-guides-v1')||'null')
    const text=(v:unknown,max:number)=>typeof v==='string'&&v.length<=max
    if(saved){
      for(const key of Object.keys(sectionDrafts)){const v=saved.sections?.[key];if(v&&text(v.title,150)&&text(v.summary,12000)&&text(v.notes,12000))sectionDrafts[key]=v}
      for(const key of Object.keys(titles)){const v=saved.titles?.[key];if(v&&text(v.title,150)&&text(v.subtitle,250))titles[key]=v}
      for(const key of Object.keys(plans)){const v=saved.plans?.[key];if(Array.isArray(v)&&v.length===plans[key]!.length&&v.every(d=>d&&text(d.task,500)&&['Learn','Drill','Review'].includes(d.mode)&&typeof d.done==='boolean'))plans[key]=v}
      for(const key of Object.keys(sectionDrafts)){if(validStudyBoxes(saved.boxes?.[key]))boxes[key]=saved.boxes[key]}
    }
  }catch{/* Unreadable drafts do not hide the guides. */}
  ready.value=true
})
</script>
<template>
  <div class="complete-guides" :class="{'complete-guides--embedded':guideOnly}">
    <div v-if="!guideOnly" class="page-heading"><div><span class="eyebrow">THE WHOLE REFERENCE, IN ONE PLACE</span><h1>Go beyond the case card.</h1><p>Every source page, its section index, your editable cases, and your own study notes.</p></div></div>
    <div class="guide-book-tabs" role="tablist" aria-label="Reference guide"><button v-for="b in guideOnly?guideBooks.filter(item=>item.id===guideOnly):guideBooks" :key="b.id" type="button" role="tab" :aria-selected="activeTab===b.id" :class="{active:activeTab===b.id}" @click="chooseGuide(b.id)"><BookOpen :size="19" /><span>{{ b.id.toUpperCase() }} sections<small>{{ b.sections.length }} sections · {{ referenceSources[b.id].pages }} source pages</small></span></button><button type="button" role="tab" :aria-selected="activeTab==='sequences'" :class="{active:activeTab==='sequences'}" @click="activeTab='sequences'"><BookOpen :size="19" /><span>Common sequences<small>Move group glossary</small></span></button></div>
    <CommonSequences v-if="activeTab==='sequences'" @open-case="emit('openCase',$event)" />
    <template v-else>
    <header class="guide-book-heading"><div><span class="eyebrow">{{ source.name }}</span><h2>{{ title.title }}</h2><p>{{ title.subtitle }}</p></div><div class="guide-book-actions"><button type="button" @click="downloadGuideCases"><Download :size="14" /> Download edited cases PDF</button><details class="guide-title-editor"><summary><Pencil :size="14" /> Edit title</summary><label>Guide title<input v-model="title.title" maxlength="150" /></label><label>Guide subtitle<input v-model="title.subtitle" maxlength="250" /></label></details></div></header>
    <div class="guide-book-layout">
      <nav class="guide-contents" aria-label="Guide contents"><div><span>CONTENTS</span><small>{{ book.sections.length }} sections</small></div><button v-for="(s,i) in book.sections" :key="s.id" type="button" :class="{active:section.id===s.id}" :aria-current="section.id===s.id?'true':undefined" @click="sectionId=s.id"><span>{{ String(i+1).padStart(2,'0') }}</span><strong>{{ sectionDrafts[`${guide}:${s.id}`]?.title }}</strong><small>{{ casesForSection(s,builtInCases,guide).length ? `${casesForSection(s,builtInCases,guide).length} cases · ` : '' }}p{{ s.page }}</small></button><p>Numbers at right are PDF pages. Printed page numbers can differ.</p></nav>
      <section class="guide-section">
        <div class="guide-section-heading"><div><span class="eyebrow">{{ guide.toUpperCase() }} / PDF PAGE {{ section.page }}</span><h3>{{ draft.title }}</h3></div><div class="guide-view-tabs" role="tablist" aria-label="Guide view"><button type="button" role="tab" :aria-selected="mode==='study'" :class="{active:mode==='study'}" @click="mode='study'"><Pencil :size="14" /> Editable guide</button><button type="button" role="tab" :aria-selected="mode==='original'" :class="{active:mode==='original'}" @click="mode='original'"><FileText :size="14" /> Source PDF</button></div></div>
        <template v-if="mode==='original'"><div class="guide-edit-callout"><p><strong>This source PDF is a fixed copy.</strong> To change diagram colours, stickers, arrows, or algorithms, open a case below or switch to the editable guide.</p><button type="button" @click="mode='study'"><Pencil :size="14" /> Open editable guide</button></div><GuideReader :guide="guide" :page="section.page" :url="source.url" /><div v-if="sectionCases.length" class="guide-pdf-cases"><h4>Algorithms and diagrams in this section</h4><p>Open a case to edit its moves or cube diagram.</p><div class="guide-case-list"><GuideCaseRow v-for="item in sectionCases" :key="item.id" :item="item" :personalization="personalizations[item.id]" :preferred="preferred[item.id]" :learned="learned.includes(item.id)" @open="emit('openCase',item.id)" @learn="emit('learn',item.id)" /></div></div></template>
        <template v-else>
          <p class="guide-section-summary">{{ draft.summary }}</p>
          <div v-if="section.topics?.length" class="guide-topic-list"><span v-for="topic in section.topics" :key="topic">{{ topic }}</span></div>
          <StudyBoxes v-model="sectionBoxes" label="Section tips & finger tricks" @reset="resetBoxes" />
          <button type="button" class="guide-open-page" @click="mode='original'"><FileText :size="19" /><span><strong>Read the original page</strong><small>All printed text, labels, diagrams, annotations, and credits</small></span><ArrowRight :size="18" /></button>
          <KeyholePractice v-if="guide==='f2l'&&section.id==='keyhole'" :cases="cases" :personalizations="personalizations" :preferred="preferred" @open-case="emit('openCase',$event)" />
          <div v-if="sectionCases.length" class="guide-case-list"><GuideCaseRow v-for="item in sectionCases" :key="item.id" :item="item" :personalization="personalizations[item.id]" :preferred="preferred[item.id]" :learned="learned.includes(item.id)" @open="emit('openCase',item.id)" @learn="emit('learn',item.id)" /></div>
          <section v-if="section.planner" class="guide-planner"><div class="guide-planner-heading"><div><span class="eyebrow">YOUR PRACTICE PLAN</span><h4>{{ guide==='oll'?'28 days of OLL':`${plan.length} days of PLL` }}</h4></div><select v-if="guide==='pll'" v-model="pace" aria-label="PLL practice schedule"><option>Easy</option><option>Moderate</option><option>Feliks</option></select></div><p>Edit any daily task and tick it off as you practice. The original schedule is available in Original pages.</p><div class="guide-plan-days"><div v-for="(day,i) in plan" :key="i" class="guide-plan-day" :class="{done:day.done}"><label><input v-model="day.done" type="checkbox" :aria-label="`Day ${i+1} complete`" /><strong>Day {{ i+1 }}</strong></label><select v-model="day.mode" :aria-label="`Day ${i+1} activity`"><option>Learn</option><option>Drill</option><option>Review</option></select><textarea v-model="day.task" :aria-label="`Day ${i+1} task`" rows="3" maxlength="500" /></div></div><button type="button" class="text-button" @click="restorePlan"><RotateCcw :size="14" /> Reset this plan</button></section>
        </template>
        <section class="guide-section-editor"><details><summary><Pencil :size="15" /> Edit this section</summary><label>Section title<input v-model="draft.title" maxlength="150" /></label><label>Section explanation<textarea v-model="draft.summary" rows="4" maxlength="12000" /></label><button type="button" class="text-button" @click="restoreSection"><RotateCcw :size="14" /> Restore section</button></details><label>Your section notes<textarea v-model="draft.notes" rows="3" maxlength="12000" placeholder="Keep the recognition cues, finger tricks, and reminders that work for you." /></label><p role="status"><Check :size="13" />{{ saveStatus }}</p></section>
        <a class="guide-source-credit" :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.name }} · Original by {{ guide === 'f2l' ? 'Cube Academy' : 'CubeHead' }} <ExternalLink :size="13" /></a>
      </section>
    </div>
    </template>
  </div>
</template>
