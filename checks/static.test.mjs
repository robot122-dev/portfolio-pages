import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { test } from 'node:test'

const output = resolve('.output/public')
const base = process.env.NUXT_APP_BASE_URL || '/'
const origin = process.env.NUXT_PUBLIC_SITE_ORIGIN || 'https://robot122-dev.github.io'
const metrikaConfigured = /^\d+$/.test(process.env.NUXT_PUBLIC_METRIKA_ID?.trim() ?? '')
const contactForm = 'https://forms.yandex.ru/u/6b102c13974ab25be03781e4'
const pages = {
  'index.html': 'Фронтенд-разработчик',
  'experience/index.html': 'Case Lab',
  'work/index.html': 'Архив работ',
  'privacy/index.html': 'Обработка данных',
  'work/catalog-save/index.html': 'два товара',
  'work/mobile-details/index.html': '124',
  'work/catalog-import/index.html': 'Три каталога',
  'work/calculator-forms/index.html': 'капчу',
  'work/baumech-configurator/index.html': 'Пятишаговый конфигуратор',
  'work/vehicle-catalog/index.html': 'Позиция прокрутки',
  'work/wordpress-performance/index.html': '215 КБ',
  '404.html': 'Страница не найдена',
}

function structuredData(html) {
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g)]
  assert.equal(scripts.length, 1)
  const data = JSON.parse(scripts[0][1])
  assert.equal(data['@context'], 'https://schema.org')
  return data['@graph']
}

test('публикуются HTML, клиентская навигация и политика скриптов для всех страниц', async () => {
  await readFile(resolve(output, '.nojekyll'))
  const indexableUrls = []
  for (const [file, snippet] of Object.entries(pages)) {
    const html = await readFile(resolve(output, file), 'utf8')
    assert.ok(html.includes(snippet), file)
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)
    assert.ok(csp, file)
    assert.doesNotMatch(csp[1], /unsafe-inline|unsafe-eval/, file)
    const metrikaEnabled = metrikaConfigured && file !== '404.html'
    assert.equal(csp[1].includes('https://mc.yandex.ru/metrika/tag.js'), metrikaEnabled, file)
    assert.deepEqual(
      csp[1].split('; ').filter(directive => directive.startsWith('frame-src ')),
      file === '404.html' ? [] : ['frame-src ' + contactForm + (metrikaEnabled ? ' https://mc.yandex.ru/metrika/match.html' : '')],
      file,
    )
    assert.doesNotMatch(html, /<(?:script|img|link)\b[^>]*(?:src|href)="https:\/\/mc\.yandex\.ru\b/i, file)
    if (file === '404.html') {
      assert.doesNotMatch(html, /<script\b/i, file)
      assert.match(html, /<meta name="robots" content="noindex">/, file)
      assert.doesNotMatch(html, /rel="canonical"/, file)
    } else {
      const url = new URL(base + file.slice(0, -'index.html'.length), origin).href
      assert.ok(html.includes('href="' + contactForm + '"'), file)
      assert.match(html, /<dialog\b[^>]*aria-labelledby="contact-dialog-title"/, file)
      assert.doesNotMatch(html, /<iframe\b[^>]*\bsrc="https:\/\/forms\.yandex\.ru/i, file)
      assert.doesNotMatch(html, /mailto:|https:\/\/t\.me\/|telegram-qr\.svg|href="https:\/\/github\.com\/robot122-dev"/i, file)
      if (file === 'privacy/index.html') {
        assert.match(html, /<meta name="robots" content="noindex, follow">/, file)
      } else {
        indexableUrls.push(url)
        assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, file)
      }
      assert.ok(html.includes(`<link rel="canonical" href="${url}">`), file)
      const cover = file === 'index.html' ? 'home' : file.split('/').at(-2)
      const image = new URL(base + `share/${cover}.jpg`, origin).href
      assert.ok(html.includes(`<meta property="og:url" content="${url}">`), file)
      assert.ok(html.includes(`<meta property="og:image" content="${image}">`), file)
      assert.ok(html.includes(`<meta name="twitter:image" content="${image}">`), file)
      assert.match(html, /<meta property="og:title" content="[^"]+">/, file)
      assert.match(html, /<meta property="og:image:width" content="1200">/, file)
      assert.match(html, /<meta property="og:image:height" content="630">/, file)
      await readFile(resolve(output, `share/${cover}.jpg`))
      assert.match(html, /<script\b[^>]*type="module"[^>]*src="/i, file)
      assert.ok(csp.index < html.indexOf('<script'), file)
      for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
        if (/\bsrc=|type="application\/json"/i.test(attrs)) continue
        const hash = createHash('sha256').update(body).digest('base64')
        assert.ok(csp[1].includes(`'sha256-${hash}'`), file)
      }
    }
    assert.doesNotMatch(html, /\b(?:GGC|AIC|PVC|AMRC)-\d+\b|origin\/master|\/home\/vadim/i, file)

    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith(base), `${file}: ${url}`)
      const target = url.slice(base.length).split(/[?#]/)[0]
      await readFile(resolve(output, target.endsWith('/') || !target ? target + 'index.html' : target))
    }
  }
  const sitemap = await readFile(resolve(output, 'sitemap.xml'), 'utf8')
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort(), indexableUrls.sort())
  const robots = await readFile(resolve(output, 'robots.txt'), 'utf8')
  assert.equal(robots, `User-agent: *\nAllow: /\nSitemap: ${new URL(base + 'sitemap.xml', origin).href}\n`)
  const home = await readFile(resolve(output, 'index.html'), 'utf8')
  assert.match(home, /<meta name="keywords" content="[^"]*фронтенд-разработчик/)
  const site = new URL(base, origin)
  const [website, profilePage, person] = structuredData(home)
  assert.equal(website['@type'], 'WebSite')
  assert.equal(website.url, site.href)
  assert.equal(profilePage['@type'], 'ProfilePage')
  assert.equal(person['@type'], 'Person')
  assert.equal(profilePage.mainEntity['@id'], person['@id'])
  assert.equal(website.publisher['@id'], person['@id'])
  const archive = await readFile(resolve(output, 'work/index.html'), 'utf8')
  const [collection] = structuredData(archive)
  assert.equal(collection['@type'], 'CollectionPage')
  const cases = indexableUrls.filter(url => url.startsWith(new URL('work/', site).href) && url !== collection.url)
  assert.deepEqual(collection.mainEntity.itemListElement.map(item => item.url).sort(), cases.sort())
  for (const url of cases) {
    const path = new URL(url).pathname.slice(base.length)
    const [article, breadcrumbs] = structuredData(await readFile(resolve(output, path, 'index.html'), 'utf8'))
    assert.equal(article['@type'], 'Article')
    assert.equal(article.mainEntityOfPage, url)
    assert.equal(article.author['@id'], person['@id'])
    assert.equal(breadcrumbs['@type'], 'BreadcrumbList')
    assert.deepEqual(breadcrumbs.itemListElement.map(crumb => crumb.item), [site.href, collection.url, url])
  }
  for (const icon of ['favicon.ico', 'favicon-120.png', 'apple-touch-icon.png', 'site.webmanifest']) {
    assert.ok(home.includes(`href="${base}${icon}"`), icon)
  }
  const manifest = JSON.parse(await readFile(resolve(output, 'site.webmanifest'), 'utf8'))
  for (const icon of manifest.icons) await readFile(resolve(output, icon.src))
  assert.match(home, /class="hero-lead">[^<]*Half-Life и GTA\./)
  assert.doesNotMatch(home, /hero-stack|Разрабатываю интерфейсы на Vue и Nuxt/)
  assert.ok(home.includes('Масса HTML-ответа'))
  assert.match(home, /class="reading-progress" aria-hidden="true"/)
  const wordpress = await readFile(resolve(output, 'work/wordpress-performance/index.html'), 'utf8')
  assert.match(wordpress, /<meter[^>]*value="36"[^>]*max="215"/)
  const about = await readFile(resolve(output, 'experience/index.html'), 'utf8')
  const [aboutPage] = structuredData(about)
  assert.equal(aboutPage['@type'], 'AboutPage')
  assert.equal(aboutPage.mainEntity['@id'], person['@id'])
  assert.ok(about.includes('href="' + base + 'case-lab-javascript.webp"'))
  assert.ok(about.includes('src="' + base + 'case-lab-javascript.webp"'))
  assert.match(about, /yandex-design-diploma-1\.webp" data-pswp-width="2100" data-pswp-height="1485"/)
  assert.match(about, /yandex-design-diploma-2\.webp" data-pswp-width="2100" data-pswp-height="1485"/)
  const files = await readdir(output, { recursive: true })
  assert.ok(!files.includes('telegram-qr.svg'))
  assert.deepEqual(files.filter(file => /(?:^|\/)(?:admin|api)(?:\/|$)/.test(file)), [])
})
