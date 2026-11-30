<script setup lang="ts">
import { experience, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: 'Опыт — Вадим Бычков',
  description: 'Проекты и рабочий стек: PHP, 1С-Битрикс, каталоги и интеграции.',
})
</script>

<template>
  <div class="experience-page">
    <div class="page-heading">
      <h1>Опыт</h1>
      <p>Веб-разработка, каталоги и интеграции.</p>
    </div>
    <section class="experience-work layout" aria-labelledby="work-title">
      <h2 id="work-title">Избранные задачи</h2>
      <ul class="work-list">
        <li v-for="entry in work" :key="entry.slug">
          <h3><a :href="`${base}work/${entry.slug}/`">{{ entry.title }}</a></h3>
          <p>{{ entry.summary }}</p>
        </li>
      </ul>
    </section>
    <section class="experience-stack layout" aria-labelledby="stack-title">
      <h2 id="stack-title">Рабочий стек</h2>
      <dl>
        <div v-for="[area, details] in experience" :key="area">
          <dt>{{ area }}</dt>
          <dd>{{ details }}</dd>
        </div>
      </dl>
    </section>
    <p class="practice">Использую AI-инструменты при разработке. Результаты сверяю по коду, журналам и тестам.</p>
  </div>
</template>
