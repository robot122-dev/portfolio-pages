import { createHash } from 'node:crypto'
import { indexableRoutes, profile } from './app/data/portfolio'

export default defineNuxtConfig({
  compatibilityDate: '2026-02-01',
  devtools: { enabled: false },
  features: { inlineStyles: false },
  runtimeConfig: {
    public: { siteOrigin: 'https://robot122-dev.github.io', metrikaId: '' },
  },
  routeRules: { '/not-found': { noScripts: true } },
  css: ['@fontsource/pt-serif/400.css', '@fontsource-variable/onest', '@fontsource/ibm-plex-mono/400.css', '~/assets/site.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'ru' },
      meta: [{ name: 'referrer', content: 'no-referrer' }],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      failOnError: true,
      ignore: ['/200.html', '/404.html'],
      routes: [...indexableRoutes.map(path => path.slice(0, -1) || '/'), '/privacy', '/robots.txt', '/sitemap.xml', '/not-found'],
    },
    hooks: {
      'prerender:generate'(route) {
        if (!route.fileName?.endsWith('.html') || !route.contents) return
        const html = route.contents.replace(/<script type="speculationrules">[\s\S]*?<\/script>/g, '')
        // GitHub Pages serves static HTML. Authorize only the inline bootstrap scripts emitted by this build.
        const hashes = new Set<string>()
        for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
          if (/\bsrc=|type="application\/json"/i.test(attrs)) continue
          hashes.add("'sha256-" + createHash('sha256').update(body).digest('base64') + "'")
        }
        const scripts = ["'self'", ...hashes].join(' ')
        const metrika = route.route !== '/not-found' && /^\d+$/.test(process.env.NUXT_PUBLIC_METRIKA_ID?.trim() ?? '')
        const metrikaOrigin = metrika ? ' https://mc.yandex.ru' : ''
        const metrikaScript = metrika ? `${metrikaOrigin}/metrika/tag.js` : ''
        const metrikaFrame = metrika ? `${metrikaOrigin}/metrika/match.html` : ''
        const frames = route.route === '/not-found' ? '' : `; frame-src ${profile.contactForm}${metrikaFrame}`
        const policy = `default-src 'none'; script-src ${scripts}${metrikaScript}; connect-src 'self'${metrikaOrigin}; style-src 'self'; font-src 'self'; img-src 'self'${metrikaOrigin}; manifest-src 'self'; base-uri 'none'; form-action 'none'${frames}`
        route.contents = html.replace(/<head>/i, '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">')
        if (route.route === '/not-found') route.fileName = '/404.html'
      },
    },
  },
})
