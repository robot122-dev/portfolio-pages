<script setup lang="ts">
import { profile, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description: 'Вадим Бычков. Frontend-разработка на JavaScript и TypeScript, Vue, Nuxt, работа с API и производительность. Избранные работы и контакты.',
})
</script>

<template>
  <section class="hero" aria-labelledby="profile-title">
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.role }}</p>
      <h1 id="profile-title">Вадим<br>Бычков</h1>
      <p class="hero-lead">Разрабатываю интерфейсы на JavaScript и TypeScript. В коммерческих проектах работал с Vue 3 и Nuxt 3: дорабатывал каталоги, личный кабинет и формы.</p>
      <div class="actions">
        <a class="button button-primary" :href="`${base}work/`">Смотреть работы <span aria-hidden="true">↗</span></a>
        <a class="button button-outline" :href="`${base}experience/`">Обо мне</a>
      </div>
    </div>
    <div class="hero-portrait">
      <img :src="`${base}portrait.webp`" alt="Портрет Вадима Бычкова" width="700" height="700" fetchpriority="high" decoding="async">
    </div>
  </section>

  <section class="home-about" aria-labelledby="home-about-title">
    <h2 id="home-about-title">Где я полезен</h2>
    <div>
      <p>Помогаю там, где интерфейс зависит от данных: в конфигураторах, каталогах и личных кабинетах. Могу проследить весь сценарий, от фильтра или поля формы до запроса к API, расчёта стоимости и передачи заявки в CRM.</p>
      <a class="text-link" :href="`${base}experience/`">Опыт и подход к работе <span aria-hidden="true">→</span></a>
    </div>
  </section>

  <section class="selected" aria-labelledby="selected-title">
    <div class="section-head">
      <h2 id="selected-title">Избранные работы</h2>
      <a class="text-link desktop-link" :href="`${base}work/`">Весь архив <span aria-hidden="true">→</span></a>
    </div>
    <article v-for="entry in work.slice(0, 2)" :key="entry.slug" class="feature">
      <div class="feature-copy">
        <p class="eyebrow">{{ entry.area }}</p>
        <h3>{{ entry.title }}</h3>
        <p>{{ entry.summary }}</p>
        <a class="text-link" :aria-label="`Читать кейс: ${entry.title}`" :href="`${base}work/${entry.slug}/`">Читать кейс <span aria-hidden="true">→</span></a>
      </div>
      <CaseFigure :entry="entry" />
    </article>
    <a class="button button-outline" :href="`${base}work/`">Все кейсы <span aria-hidden="true">→</span></a>
  </section>
</template>
