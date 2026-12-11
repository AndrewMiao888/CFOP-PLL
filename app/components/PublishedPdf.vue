<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Download, FileText, LockKeyhole, LogOut, Pencil, RefreshCw, Unlock } from '@lucide/vue'
import type { CmsResponse, GuideId } from '../../shared/cms'
import { withAppBase } from '~/utils/app-path'

const props = defineProps<{ state: CmsResponse; ready: boolean; loadError: string }>()
const emit = defineEmits<{ edit: []; refresh: []; login: [password: string]; logout: [] }>()
const guide = ref<GuideId>('f2l')
const password = ref('')
const refreshNumber = ref(0)
const baseURL = useRuntimeConfig().app.baseURL
const appPath = (path: string) => withAppBase(path, baseURL)
const editCount = computed(() => Object.keys(props.state.content.cases).length)
const guides = computed<{ id: GuideId; page: number }[]>(() => [{ id: 'f2l', page: 1 }, { id: 'oll', page: 12 }, { id: 'pll', page: 19 }, { id: 'zbll', page: editCount.value ? 29 : 28 }])
const pdfUrl = computed(() => appPath(`/api/print-pdf?revision=${encodeURIComponent(props.state.revision || '')}&refresh=${refreshNumber.value}#page=${guides.value.find(item => item.id === guide.value)!.page}`))

function signIn() {
  emit('login', password.value)
  password.value = ''
}

function refresh() {
  refreshNumber.value++
  emit('refresh')
}
</script>

<template>
  <div class="published-pdf">
    <header class="page-heading">
      <div><span class="eyebrow">PUBLISHED GUIDE PDFS</span><h1>Published F2L, OLL, PLL and ZBLL PDF</h1><p v-if="state.content.pdfAccess === 'unlocked'">These PDFs are publicly unlocked. Sign in on any device to change their shared access or edit the guides.</p><p v-else>The PDFs are locked across devices. Sign in with the authorized Google account or editor code to view and manage them.</p></div>
      <button v-if="state.authenticated" type="button" class="secondary-button" @click="emit('edit')"><Pencil :size="16" /> Edit in content manager</button>
    </header>
    <p v-if="!ready && !loadError" class="published-pdf-message" role="status">Checking access…</p>
    <div v-else-if="!state.configured" class="cms-notice"><LockKeyhole :size="23" /><div><strong>Protected PDFs need CMS setup</strong><p>Connect the CMS and set a Cubeflow code to enable viewing.</p></div></div>
    <div v-else-if="!state.authenticated && state.content.pdfAccess !== 'unlocked'" class="cms-login published-pdf-login"><LockKeyhole :size="22" /><div><h2>Sign in to view protected PDFs</h2><p>Authorized editor access works across your devices.</p><a v-if="state.googleLogin" class="primary-button" :href="appPath('/api/cms/google')">Sign in with Google</a><form class="cms-code-login" @submit.prevent="signIn"><label>Or use the editor code<input v-model="password" type="password" autocomplete="current-password" required /></label><button type="submit" class="secondary-button">Unlock with editor code <ArrowRight :size="16" /></button></form></div></div>
    <template v-else>
      <div class="published-pdf-tabs" role="tablist" aria-label="PDF starting section">
        <button v-for="item in guides" :key="item.id" type="button" role="tab" :aria-selected="guide === item.id" :class="{ active: guide === item.id }" @click="guide = item.id"><FileText :size="18" /> {{ item.id.toUpperCase() }} pages</button>
      </div>
      <section class="published-pdf-card">
        <div class="published-pdf-toolbar">
          <div><strong>Edited merged guide</strong><span>Original page layout · {{ editCount }} CMS case {{ editCount === 1 ? 'edit' : 'edits' }} applied</span></div>
          <div class="published-pdf-actions"><span v-if="state.content.pdfAccess === 'unlocked'" class="published-pdf-access"><Unlock :size="14" /> Publicly unlocked</span><button type="button" class="secondary-button" @click="refresh"><RefreshCw :size="15" /> Refresh</button><button v-if="state.authenticated" type="button" class="secondary-button" @click="emit('logout')"><LogOut :size="15" /> Sign out this device</button><a class="secondary-button" :href="appPath('/og-pdf')" target="_blank" rel="noopener noreferrer"><FileText :size="15" /> Unchanged original</a><a class="primary-button" :href="appPath('/api/print-pdf?download=1')"><Download :size="15" /> Download edited PDF</a></div>
        </div>
        <iframe :key="pdfUrl" :src="pdfUrl" title="CMS edited F2L, OLL, PLL and ZBLL PDF" />
      </section>
      <p class="published-pdf-note"><a :href="appPath('/print-pdf')" target="_blank" rel="noopener noreferrer">Open the edited PDF</a> · <a :href="appPath('/og-pdf')" target="_blank" rel="noopener noreferrer">Open the unchanged merged original</a>. Publishing a CMS edit updates the edited PDF on the next load.<template v-if="!state.authenticated"> <a :href="appPath('/studio')">Editor sign-in</a> to manage shared access.</template></p>
    </template>
    <p v-if="loadError" class="published-pdf-message published-pdf-error" role="alert">{{ loadError }}</p>
  </div>
</template>
