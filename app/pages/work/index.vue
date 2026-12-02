<script setup lang="ts">
import { githubProjects, work, workTopics } from '../../data/portfolio'

usePortfolioSeo(
  'Кейсы веб-разработки — Вадим Бычков',
  'Конфигуратор BAUMECH, автомобильный каталог на Vue и Nuxt, оптимизация WordPress и интеграции с 1С. Задачи, решения и результаты.',
  'work',
  'кейсы веб-разработки, BAUMECH, Vue, Nuxt, оптимизация WordPress, интеграция с 1С',
)
usePortfolioSchema(site => [{
  '@type': 'CollectionPage',
  url: new URL('work/', site).href,
  name: 'Архив работ',
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemListElement: work.map(entry => ({
      '@type': 'ListItem',
      name: entry.title,
      url: new URL(`work/${entry.slug}/`, site).href,
    })),
  },
}])
</script>

<template>
  <div>
    <div class="page-heading">
      <h1>Архив работ</h1>
      <p>Рабочие задачи, инженерные решения и результаты, которые удалось проверить.</p>
    </div>
    <div class="archive">
      <nav class="archive-nav" aria-label="Темы работ">
        <a v-for="topic in workTopics" :key="topic.id" :href="`#${topic.id}`">{{ topic.title }} <span aria-hidden="true">↓</span></a>
        <a href="#github-projects">Проекты на GitHub <span aria-hidden="true">↓</span></a>
      </nav>
      <div class="archive-groups">
        <section v-for="topic in workTopics" :id="topic.id" :key="topic.id" class="archive-group">
          <h2>{{ topic.title }}</h2>
          <article v-for="entry in work.filter(item => item.topic === topic.id)" :key="entry.slug" class="archive-entry">
            <div class="archive-result">
              <span class="index-mark" :class="`index-mark-${entry.topic}`" aria-hidden="true"><i></i><i></i><i></i></span>
              <strong>{{ entry.result }}</strong>
            </div>
            <div>
              <h3><NuxtLink :to="`/work/${entry.slug}/`">{{ entry.title }} <ForwardArrow /></NuxtLink></h3>
              <p>{{ entry.summary }}</p>
            </div>
          </article>
        </section>
        <section id="github-projects" class="archive-group">
          <h2>Проекты на GitHub</h2>
          <ProjectCards :projects="githubProjects" label="Листание проектов GitHub" />
        </section>
      </div>
    </div>
  </div>
</template>
