import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { test } from 'node:test'

const output = resolve('.output/public')
const base = process.env.NUXT_APP_BASE_URL || '/'
const pages = {
  'index.html': 'Frontend-разработчик',
  'experience/index.html': 'Case Lab',
  'work/index.html': 'Архив работ',
  'work/catalog-save/index.html': 'два товара',
  'work/mobile-details/index.html': '124',
  'work/catalog-import/index.html': 'Три каталога',
  'work/calculator-forms/index.html': 'капчу',
  'work/baumech-configurator/index.html': 'Пятишаговый конфигуратор',
  'work/vehicle-catalog/index.html': 'Позиция прокрутки',
  'work/wordpress-performance/index.html': '215 КБ',
  '404.html': 'Страница не найдена',
}

test('публикуются HTML, клиентская навигация и политика скриптов для всех страниц', async () => {
  await readFile(resolve(output, '.nojekyll'))
  for (const [file, snippet] of Object.entries(pages)) {
    const html = await readFile(resolve(output, file), 'utf8')
    assert.ok(html.includes(snippet), file)
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)
    assert.ok(csp, file)
    assert.doesNotMatch(csp[1], /unsafe-inline|unsafe-eval/, file)
    if (file === '404.html') {
      assert.doesNotMatch(html, /<script\b/i, file)
    } else {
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
  const home = await readFile(resolve(output, 'index.html'), 'utf8')
  assert.ok(home.includes('Масса HTML-ответа'))
  assert.match(home, /class="reading-progress" aria-hidden="true"/)
  assert.match(home, /href="https:\/\/t\.me\/blackblonde" class="contact-action contact-telegram"[\s\S]*?telegram-qr\.svg" alt="" width="84" height="84"/)
  assert.match(home, /href="mailto:iam@vadim4ndreevich\.ru"[\s\S]*?class="mail-icon"/)
  const wordpress = await readFile(resolve(output, 'work/wordpress-performance/index.html'), 'utf8')
  assert.match(wordpress, /<meter[^>]*value="36"[^>]*max="215"/)
  const about = await readFile(resolve(output, 'experience/index.html'), 'utf8')
  assert.ok(about.includes('href="' + base + 'case-lab-javascript.webp"'))
  assert.ok(about.includes('src="' + base + 'case-lab-javascript.webp"'))
  assert.match(about, /yandex-design-diploma-1\.webp" data-pswp-width="2100" data-pswp-height="1485"/)
  assert.match(about, /yandex-design-diploma-2\.webp" data-pswp-width="2100" data-pswp-height="1485"/)
  assert.deepEqual((await readdir(output, { recursive: true })).filter(file => /(?:^|\/)(?:admin|api)(?:\/|$)/.test(file)), [])
})
