<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ArrowRight, Check, Cloud, LockKeyhole, RefreshCw, LogOut, Unlock } from '@lucide/vue'
import { builtInCases, referenceSources, type CubeCase } from '~/utils/case-data'
import type { CmsResponse, GuideId } from '../../shared/cms'
import { withAppBase } from '~/utils/app-path'

const props = defineProps<{ state: CmsResponse; cases: CubeCase[]; saving: boolean; status: string; error: string }>()
const emit = defineEmits<{ login: [password: string]; logout: []; savePdf: [guide: GuideId, url: string]; openCase: [id: string]; refresh: []; setPdfAccess: [access: 'locked' | 'unlocked'] }>()
const baseURL = useRuntimeConfig().app.baseURL
const appPath = (path: string) => withAppBase(path, baseURL)
const password = ref('')
const search = ref('')
const set = ref<'all' | 'F2L' | 'OLL' | 'PLL' | 'ZBLL'>('all')
const drafts = reactive<Record<GuideId, string>>({ f2l: '', oll: '', pll: '', zbll: '' })
const guideIds: GuideId[] = ['f2l', 'oll', 'pll', 'zbll']
watch(() => props.state.content.pdfs, pdfs => {
  for (const id of guideIds) drafts[id] = pdfs[id] || referenceSources[id].url
}, { immediate: true, deep: true })
const visible = computed(() => props.cases.filter(item => (builtInCases.some(base => base.id === item.id) || item.set === 'ZBLL') &&
  (set.value === 'all' || item.set === set.value) &&
  (!search.value.trim() || [item.name, item.group, item.id, props.state.content.cases[item.id]?.algorithm || item.algorithm].some(text => text.toLowerCase().includes(search.value.trim().toLowerCase())))))
function signIn() { emit('login', password.value); password.value = '' }
</script>

<template>
  <div class="cms-panel">
    <header class="page-heading"><div><span class="eyebrow">CLOUD CONTENT MANAGER</span><h1>PDFs, algorithms and diagrams</h1><p>Publish guide links and case edits from your browser. The protected print PDF updates with your published case edits.</p></div></header>
    <div v-if="!state.configured" class="cms-notice"><Cloud :size="23" /><div><strong>Cloud publishing needs setup</strong><p>Connect a Vercel Blob store and set the CMS credentials to enable publishing. The PDF readers and personal case studio still work.</p></div></div>
    <div v-else-if="!state.authenticated" class="cms-login"><LockKeyhole :size="22" /><div><h2>Cube Academy sign in</h2><p>Sign in with the authorized Google account to edit shared content from any device.</p><a v-if="state.googleLogin" class="primary-button" :href="appPath('/api/cms/google')">Sign in with Google</a><p v-else class="cms-google-unavailable">Google sign-in needs OAuth credentials in the deployment settings.</p><form class="cms-code-login" @submit.prevent="signIn"><label>Or use the editor code<input v-model="password" type="password" autocomplete="current-password" required /></label><button type="submit" class="secondary-button">Sign in with editor code <ArrowRight :size="16" /></button></form></div></div>
    <template v-else>
      <div class="cms-toolbar"><span><Check :size="15" /> Signed in to Cube Academy</span><div><button type="button" @click="emit('refresh')"><RefreshCw :size="15" /> Refresh</button><button type="button" @click="emit('logout')"><LogOut :size="15" /> Sign out</button></div></div>
      <section class="cms-pdf-access" aria-labelledby="cms-pdf-access-title"><div><span class="eyebrow">SHARED ACCESS · ALL DEVICES</span><h2 id="cms-pdf-access-title">PDF access is {{ state.content.pdfAccess === 'unlocked' ? 'public' : 'locked' }}</h2><p>{{ state.content.pdfAccess === 'unlocked' ? 'Anyone with the link can view or download the PDFs. Lock them here to require the editor code again.' : 'Only a device signed in with the editor code can view or download the PDFs.' }}</p></div><div class="cms-pdf-access-actions"><button type="button" class="secondary-button" :disabled="saving || state.content.pdfAccess !== 'unlocked'" @click="emit('setPdfAccess', 'locked')"><LockKeyhole :size="15" /> Lock PDFs</button><button type="button" class="primary-button" :disabled="saving || state.content.pdfAccess === 'unlocked'" @click="emit('setPdfAccess', 'unlocked')"><Unlock :size="15" /> Unlock for everyone</button></div></section>
      <section class="cms-pdf-section"><div class="cms-section-heading"><h2>Guide PDFs and source links</h2><p>The edited print PDF uses the original page layout and your current published CMS cases, then adds all 472 SpeedCubeDB ZBLL cases with matching diagrams and algorithms. The original merged PDF stays unchanged.</p><p><a class="cms-local-pdf" :href="appPath('/print-pdf')" target="_blank" rel="noopener noreferrer">View edited print PDF</a> · <a class="cms-local-pdf" :href="appPath('/og-pdf')" target="_blank" rel="noopener noreferrer">View unchanged original</a></p></div><div class="cms-pdf-grid"><form v-for="id in guideIds" :key="id" @submit.prevent="emit('savePdf', id, drafts[id])"><label :for="`cms-pdf-${id}`">{{ id.toUpperCase() }} creator link</label><a v-if="id !== 'zbll'" class="cms-local-pdf" :href="appPath(`/reference/${id}.pdf`)" target="_blank" rel="noopener noreferrer">View saved {{ id.toUpperCase() }} PDF</a><a v-else class="cms-local-pdf" :href="referenceSources.zbll.url" target="_blank" rel="noopener noreferrer">View SpeedCubeDB ZBLL</a><input :id="`cms-pdf-${id}`" v-model="drafts[id]" type="url" maxlength="2048" required /><button type="submit" :disabled="saving || drafts[id] === (state.content.pdfs[id] || referenceSources[id].url)"><Cloud :size="14" /> Publish {{ id.toUpperCase() }} link</button></form></div></section>
      <section class="cms-case-section"><div class="cms-section-heading"><h2>Case algorithms and diagrams</h2><p>Open a case, edit its moves or cube diagram, then publish from the case studio.</p></div><div class="cms-case-filters"><input v-model="search" type="search" placeholder="Find a case or algorithm" aria-label="Find CMS case" /><select v-model="set" aria-label="Filter CMS cases"><option value="all">All sets</option><option>F2L</option><option>OLL</option><option>PLL</option><option>ZBLL</option></select></div><div class="cms-case-list"><button v-for="item in visible" :key="item.id" type="button" @click="emit('openCase',item.id)"><span><small>{{ item.set }} · {{ item.group }}</small><strong>{{ item.name }}</strong><code>{{ state.content.cases[item.id]?.algorithm || item.algorithm }}</code></span><span class="cms-case-published">{{ state.content.cases[item.id] ? 'Published edit' : 'Original' }}</span><ArrowRight :size="16" /></button></div><p v-if="!visible.length" class="empty-state">No cases match this search.</p></section>
    </template>
    <p v-if="status" class="cms-status" role="status">{{ status }}</p>
    <p v-if="error" class="cms-error" role="alert">{{ error }}</p>
  </div>
</template>
