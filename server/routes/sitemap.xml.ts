import { indexableRoutes } from '../../app/data/portfolio'

export default defineEventHandler((event) => {
  const { app: { baseURL }, public: { siteOrigin } } = useRuntimeConfig(event)
  const entries = indexableRoutes.map(path => `<url><loc>${new URL(baseURL + path.slice(1), siteOrigin).href}</loc></url>`)
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
})
