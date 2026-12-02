<script setup lang="ts">
type Choice = 'allowed' | 'denied'
type Metrika = ((...args: unknown[]) => void) & { a?: unknown[][], l?: number }

const config = useRuntimeConfig()
const counter = String(config.public.metrikaId).trim()
const id = Number(counter)
const configured = /^[0-9]+$/.test(counter) && Number.isSafeInteger(id) && id > 0
const route = useRoute()
const key = 'portfolio-analytics-choice'
const ready = ref(false)
const open = ref(false)
const choice = ref<Choice>()
const optionsButton = useTemplateRef('optionsButton')
const panel = useTemplateRef('panel')
let hit: Metrika | undefined

function pageView() {
  const path = config.app.baseURL + route.path.slice(1)
  hit?.(id, 'hit', new URL(path, location.origin).href, { title: 'Портфолио' })
}

function start() {
  if (hit) return
  const browser = window as Window & { ym?: Metrika }
  const queue: Metrika = (...args) => (queue.a ??= []).push(args)
  browser.ym ??= queue
  browser.ym.l = Date.now()
  hit = (...args) => browser.ym?.(...args)
  hit(id, 'init', { defer: true, webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: false })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://mc.yandex.ru/metrika/tag.js'
  document.head.append(script)
  pageView()
}

onMounted(() => {
  if (!configured) return
  ready.value = true
  try {
    const stored = localStorage.getItem(key)
    if (stored === 'allowed' || stored === 'denied') choice.value = stored
  } catch { /* Keep the choice for this visit when storage is unavailable. */ }
  open.value = !choice.value
  if (choice.value === 'allowed') start()
})

async function toggleOptions() {
  open.value = !open.value
  if (!open.value) return
  await nextTick()
  panel.value?.focus({ preventScroll: true })
}

function closeOptions() {
  open.value = false
  optionsButton.value?.focus({ preventScroll: true })
}

async function save(next: Choice) {
  const withdrawing = next === 'denied' && choice.value === 'allowed' && !!hit
  choice.value = next
  try { localStorage.setItem(key, next) } catch { /* Storage may be disabled. */ }
  open.value = false
  if (withdrawing) {
    hit?.(id, 'destruct')
    location.reload()
    return
  }
  if (next === 'allowed') start()
  await nextTick()
  optionsButton.value?.focus({ preventScroll: true })
}

watch(() => route.path, () => {
  if (choice.value === 'allowed') pageView()
})
</script>

<template>
  <div class="contact-policy">
    <button v-if="ready" ref="optionsButton" type="button" class="analytics-options" aria-controls="analytics-dock" :aria-expanded="open" @click="toggleOptions">
      Настройки аналитики
    </button>
    <NuxtLink class="privacy-link" to="/privacy/" @click="open = false">Обработка данных</NuxtLink>
  </div>
  <Teleport v-if="ready && open" to="#analytics-dock">
    <section ref="panel" class="analytics-consent" aria-labelledby="analytics-title" tabindex="-1" @keydown.esc.stop="closeOptions">
      <h2 id="analytics-title">Аналитика посещений</h2>
      <div class="analytics-info">
        <p>С твоего согласия Яндекс Метрика использует аналитические cookies и получает данные о просмотрах, браузере и устройстве.</p>
        <p><NuxtLink to="/privacy/" @click="open = false">Обработка данных</NuxtLink></p>
      </div>
      <div class="analytics-actions">
        <button type="button" class="button button-outline" @click="save('denied')">Отключить</button>
        <button type="button" class="button button-primary" @click="save('allowed')">Разрешить Метрику</button>
      </div>
    </section>
  </Teleport>
</template>
