import { work } from './app/data/portfolio'

export default defineNuxtConfig({
  compatibilityDate: '2026-02-01',
  devtools: { enabled: false },
  features: { inlineStyles: false },
  routeRules: { '/**': { noScripts: true } },
  css: ['@fontsource-variable/golos-text', '~/assets/site.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      meta: [
        { name: 'referrer', content: 'no-referrer' },
        ...(!import.meta.dev ? [{
          'http-equiv': 'Content-Security-Policy',
          content: "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'",
        }] : []),
      ],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      failOnError: true,
      ignore: ['/200.html', '/404.html'],
      routes: ['/', '/experience', '/not-found', ...work.map(entry => `/work/${entry.slug}`)],
    },
    hooks: {
      'prerender:generate'(route) {
        if (!route.fileName?.endsWith('.html') || !route.data) return
        // Nuxt 4.7 emits navigation hints even for scriptless routes,
        // and Nitro 2.14 hands route.data over as bytes, not a string.
        const html = typeof route.data === 'string' ? route.data : new TextDecoder().decode(route.data)
        route.data = html.replace(/<script type="speculationrules">[\s\S]*?<\/script>/g, '')
        if (route.route === '/not-found') route.fileName = '/404.html'
      },
    },
  },
})
