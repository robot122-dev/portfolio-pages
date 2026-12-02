export function usePortfolioSchema(buildGraph: (site: URL, personId: string) => Record<string, unknown>[]) {
  const { app: { baseURL }, public: { siteOrigin } } = useRuntimeConfig()
  const site = new URL(baseURL, siteOrigin)
  const graph = {
    '@context': 'https://schema.org',
    '@graph': buildGraph(site, new URL('#vadim-bychkov', site).href),
  }

  useHead({
    script: [{
      key: 'portfolio-schema',
      type: 'application/ld+json',
      textContent: JSON.stringify(graph).replace(/</g, '\\u003c'),
    }],
  })
}
