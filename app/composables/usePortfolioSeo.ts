export function usePortfolioSeo(title: string, description: string, cover: string, keywords?: string) {
  const { app: { baseURL }, public: { siteOrigin } } = useRuntimeConfig()
  const image = new URL(`${baseURL}share/${cover}.jpg`, siteOrigin).href

  useSeoMeta({
    title,
    description,
    keywords,
    ogType: 'website',
    ogLocale: 'ru_RU',
    ogSiteName: 'Вадим Бычков · Портфолио',
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: title,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: title,
  })
}
