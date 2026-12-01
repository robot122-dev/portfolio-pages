<script setup lang="ts">
import { work } from '../../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const slug = useRoute().params.slug
const index = work.findIndex(item => item.slug === slug)
const entry = work[index]
if (!entry) throw createError({ statusCode: 404 })

const next = work[(index + 1) % work.length]!
useSeoMeta({
  title: `${entry.title} — Вадим Бычков`,
  description: entry.summary,
})
</script>

<template>
  <article class="case">
    <a class="text-link backlink" :href="`${base}work/`"><span aria-hidden="true">←</span> Архив работ</a>
    <div class="case-opening">
      <header class="page-heading case-heading">
        <p class="eyebrow">{{ entry.area }}</p>
        <h1>{{ entry.title }}</h1>
        <div class="case-deck">
          <p>{{ entry.summary }}</p>
          <p class="case-result"><span>Результат</span><strong>{{ entry.result }}</strong></p>
        </div>
      </header>
      <CaseFigure :entry="entry" />
    </div>
    <div class="case-body">
      <section>
        <h2>Что происходило</h2>
        <p>{{ entry.context }}</p>
      </section>
      <section>
        <h2>Как решили задачу</h2>
        <p>{{ entry.decision }}</p>
      </section>
      <section>
        <h2>Результат и проверка</h2>
        <div>
          <p>{{ entry.evidence }}</p>
          <p class="scope">{{ entry.scope }}</p>
        </div>
      </section>
      <p class="tools">{{ entry.tools }}</p>
    </div>
    <a class="next-project" :href="`${base}work/${next.slug}/`">
      <span><small>Следующая работа</small><strong>{{ next.title }}</strong></span>
      <span class="next-arrow" aria-hidden="true">↗</span>
    </a>
  </article>
</template>
