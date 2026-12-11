export default defineNuxtConfig({
  compatibilityDate: '2026-10-04',
  css: ['~/assets/main.css', '~/assets/studio.css', '~/assets/learning.css', '~/assets/cube-3d.css', '~/assets/guides.css', '~/assets/annotations.css', '~/assets/refinements.css', '~/assets/method-visuals.css', '~/assets/cms.css', '~/assets/published-pdf.css', '~/assets/two-by-two.css', '~/assets/fundamentals.css', '~/assets/academy.css', '~/assets/academy-algorithms.css'],
  devtools: { enabled: false },
  app: {
    baseURL: '/',
    head: {
      title: 'Cubeflow — Cube Learning Studio',
      meta: [
        { name: 'description', content: 'Learn 2×2 and 3×3 cube methods with tutorials, videos, algorithm case diagrams, and a personal cube learning studio.' },
        { property: 'og:title', content: 'Cubeflow — 3×3 Cube Learning Studio' },
        { property: 'og:description', content: '155 F2L, OLL and PLL cases. Edit stickers, swap pieces, draw arrows, watch tutorials and save your personal cube notebook.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://cubeflow3d.vercel.app/' },
        { name: 'theme-color', content: '#111522' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon.svg?v=3' },
        { rel: 'canonical', href: 'https://cubeflow3d.vercel.app/' }
      ]
    }
  }
})
