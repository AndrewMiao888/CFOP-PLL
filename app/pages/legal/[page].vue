<script setup lang="ts">
const route = useRoute()
definePageMeta({ alias: '/cubeacademy/legal/:page' })
const pages = {
  about: { title: 'About this recreation', body: 'This is an original, frontend-only Nuxt implementation for development and learning. It is informed by publicly visible Cube Academy material and does not claim to contain recovered proprietary source code.' },
  privacy: { title: 'Privacy', body: 'Learning progress and saved algorithms are stored only in your browser. This recreation does not require an account and does not send this data to a production backend.' },
  contact: { title: 'Contact', body: 'For the official Cube Academy team, products or course support, use the official Cube Academy website. This local recreation is not an official support channel.' }
} as const
const page = computed(() => pages[route.params.page as keyof typeof pages])
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found' })
useSeoMeta({ title: () => `${page.value!.title} — Cube Academy recreation` })
</script>
<template><section v-if="page" class="academy-legal academy-container"><span class="academy-kicker">Information</span><h1>{{ page.title }}</h1><p>{{ page.body }}</p><a v-if="route.params.page === 'contact'" href="https://www.cube.academy/contact" target="_blank" rel="noreferrer" class="academy-button primary">Open official contact page ↗</a><AcademyLink v-else to="/" class="academy-button secondary">Back home</AcademyLink></section></template>
