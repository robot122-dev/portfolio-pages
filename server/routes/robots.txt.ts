export default defineEventHandler((event) => {
  const { app: { baseURL }, public: { siteOrigin } } = useRuntimeConfig(event)
  const sitemap = new URL(baseURL + 'sitemap.xml', siteOrigin).href
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`
})
