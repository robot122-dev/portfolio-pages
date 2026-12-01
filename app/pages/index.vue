<script setup lang="ts">
import { profile, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const featured = work.filter(entry => entry.slug === 'baumech-configurator' || entry.slug === 'wordpress-performance')
useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description: 'Вадим Бычков. Frontend-разработка на JavaScript и TypeScript, Vue, Nuxt, работа с API и производительность. Избранные работы и контакты.',
})
</script>

<template>
  <section class="hero" aria-labelledby="profile-title">
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.role }} <span class="hero-stack">/ Vue · Nuxt</span></p>
      <h1 id="profile-title">Вадим<br>Бычков</h1>
      <p class="hero-lead">Разрабатываю интерфейсы на Vue и Nuxt: каталоги, конфигураторы и личные кабинеты.</p>
      <div class="actions">
        <a class="button button-primary" :href="`${base}work/`">Смотреть работы <span aria-hidden="true">↗</span></a>
        <a class="text-link" :href="`${base}experience/`">Обо мне <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="hero-portrait">
      <img :src="`${base}portrait.webp`" alt="Портрет Вадима Бычкова" width="700" height="700" fetchpriority="high" decoding="async">
    </div>
  </section>

  <section class="selected" aria-labelledby="selected-title">
    <div class="section-head">
      <h2 id="selected-title">Избранные работы</h2>
      <a class="text-link desktop-link" :href="`${base}work/`">Весь архив <span aria-hidden="true">→</span></a>
    </div>
    <article v-for="entry in featured" :key="entry.slug" class="feature" :class="`feature-${entry.slug}`">
      <div class="feature-copy">
        <p class="eyebrow">{{ entry.area }}</p>
        <h3>{{ entry.slug === 'baumech-configurator' ? 'Конфигуратор BAUMECH' : entry.title }}</h3>
        <p>{{ entry.summary }}</p>
        <a class="button button-outline" :aria-label="`Читать кейс: ${entry.title}`" :href="`${base}work/${entry.slug}/`">
          Читать кейс <span aria-hidden="true">↗</span>
        </a>
      </div>
      <CaseFigure :entry="entry" />
    </article>
    <a class="button button-outline" :href="`${base}work/`">Все кейсы <span aria-hidden="true">→</span></a>
  </section>

  <section class="home-about" aria-labelledby="home-about-title">
    <h2 id="home-about-title">Интерфейс, данные, результат</h2>
    <div>
      <p>Дорабатываю сценарии на JavaScript, TypeScript, Vue 3 и Nuxt 3. Смотрю на весь путь: что человек делает на экране, какие данные уходят в API и чем подтверждается результат.</p>
      <a class="text-link" :href="`${base}experience/`">Опыт и подход к работе <span aria-hidden="true">→</span></a>
    </div>
  </section>
</template>
