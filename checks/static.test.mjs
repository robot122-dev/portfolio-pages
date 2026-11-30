import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { test } from 'node:test'

const output = resolve('.output/public')
const base = process.env.NUXT_APP_BASE_URL || '/'
const pages = {
  'index.html': 'Почему каталог падал при массовом сохранении',
  'experience/index.html': 'Обо мне',
  'work/index.html': 'Архив работ',
  'work/catalog-save/index.html': 'два товара',
  'work/mobile-details/index.html': '124',
  'work/catalog-import/index.html': 'Три каталога',
  'work/calculator-forms/index.html': 'капчу',
  '404.html': 'Страница не найдена',
}

test('публикуются все страницы, доступные без клиентских скриптов', async () => {
  await readFile(resolve(output, '.nojekyll'))
  for (const [file, snippet] of Object.entries(pages)) {
    const html = await readFile(resolve(output, file), 'utf8')
    assert.ok(html.includes(snippet), file)
    assert.doesNotMatch(html, /<script\b/i, file)
    assert.doesNotMatch(html, /\b(?:GGC|AIC|PVC|AMRC)-\d+\b|origin\/master|\/home\/vadim/i, file)

    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith(base), `${file}: ${url}`)
      const target = url.slice(base.length).split(/[?#]/)[0]
      await readFile(resolve(output, target.endsWith('/') || !target ? target + 'index.html' : target))
    }
  }
  assert.deepEqual((await readdir(output, { recursive: true })).filter(file => /(?:^|\/)(?:admin|api)(?:\/|$)/.test(file)), [])
})
