import { work } from './app/data/portfolio'

export default defineNuxtConfig({
  compatibilityDate: '2026-02-01',
  devtools: { enabled: false },
  features: { inlineStyles: false },
  routeRules: { '/**': { noScripts: true } },
  css: ['@fontsource/pt-serif/400.css', '@fontsource-variable/onest', '@fontsource/ibm-plex-mono/400.css', '~/assets/site.css'],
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
      routes: ['/', '/experience', '/work', '/not-found', ...work.map(entry => `/work/${entry.slug}`)],
    },
    hooks: {
      'prerender:generate'(route) {
        if (!route.fileName?.endsWith('.html') || !route.contents) return
        // Nuxt 4.7 emits navigation hints even for scriptless routes,
        // and Nitro 2.14 hands route.contents over as bytes, not a string.
        const html = typeof route.contents === 'string' ? route.contents : new TextDecoder().decode(route.contents)
        route.contents = html.replace(/<script type="speculationrules">[\s\S]*?<\/script>/g, '')
        if (route.route === '/not-found') route.fileName = '/404.html'
      },
    },
  },
})
