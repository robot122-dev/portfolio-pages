<script setup lang="ts">
import { work } from '../../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const entry = work.find(item => item.slug === useRoute().params.slug)
if (!entry) throw createError({ statusCode: 404 })

useSeoMeta({
  title: `${entry.title} — Вадим Бычков`,
  description: entry.summary,
})
</script>

<template>
  <article class="case">
    <a class="detail-link" :href="`${base}experience/`">Все задачи</a>
    <div class="page-heading">
      <h1>{{ entry.title }}</h1>
      <p>{{ entry.summary }}</p>
    </div>
    <section>
      <h2>Что происходило</h2>
      <p>{{ entry.context }}</p>
    </section>
    <section>
      <h2>Какое решение приняли</h2>
      <p>{{ entry.decision }}</p>
    </section>
    <section>
      <h2>Как проверили</h2>
      <p>{{ entry.evidence }}</p>
      <p class="scope">{{ entry.scope }}</p>
    </section>
    <p class="tools">{{ entry.tools }}</p>
  </article>
</template>
