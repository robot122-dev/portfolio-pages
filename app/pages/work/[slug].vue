<script setup lang="ts">
import { work } from '../../data/portfolio'

definePageMeta({ key: route => route.path })

const slug = useRoute().params.slug
const index = work.findIndex(item => item.slug === slug)
const entry = work[index]
if (!entry) throw createError({ statusCode: 404 })

const next = work[(index + 1) % work.length]!
usePortfolioSeo(`${entry.title} — Вадим Бычков`, entry.summary, entry.slug, entry.tools)
</script>

<template>
  <article class="case">
    <NuxtLink class="text-link backlink" to="/work/"><span aria-hidden="true">←</span> Архив работ</NuxtLink>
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
    <NuxtLink class="next-project" :to="`/work/${next.slug}/`">
      <span><small>Следующая работа</small><strong>{{ next.title }}</strong></span>
      <ForwardArrow class="next-arrow" />
    </NuxtLink>
  </article>
</template>
