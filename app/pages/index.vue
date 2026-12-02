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
  <div>
    <section class="hero" aria-labelledby="profile-title">
      <div class="hero-copy">
        <p class="eyebrow">{{ profile.role }} <span class="hero-stack">/ Vue · Nuxt</span></p>
        <h1 id="profile-title">Вадим<br>Бычков</h1>
        <p class="hero-lead">Разрабатываю интерфейсы на Vue и Nuxt: каталоги, конфигураторы и личные кабинеты.</p>
        <div class="actions">
          <NuxtLink class="button button-primary" to="/work/">Смотреть работы <ForwardArrow /></NuxtLink>
          <NuxtLink class="text-link" to="/experience/">Обо мне <ForwardArrow /></NuxtLink>
        </div>
      </div>
      <div class="hero-portrait">
        <img :src="`${base}portrait.webp`" alt="Портрет автора" width="700" height="700" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section class="selected" aria-labelledby="selected-title">
      <div class="section-head">
        <h2 id="selected-title">Избранные работы</h2>
        <NuxtLink class="text-link desktop-link" to="/work/">Весь архив <ForwardArrow /></NuxtLink>
      </div>
      <p class="mobile-slide-hint">Листайте вправо <ForwardArrow /></p>
      <div class="mobile-slides featured-slides" @focusin="revealFocusedSlide">
        <article v-for="entry in featured" :key="entry.slug" class="feature" :class="`feature-${entry.slug}`">
          <div class="feature-copy">
            <p class="eyebrow">{{ entry.area }}</p>
            <h3>{{ entry.slug === 'baumech-configurator' ? 'Конфигуратор BAUMECH' : entry.title }}</h3>
            <p>{{ entry.summary }}</p>
            <NuxtLink class="button button-outline" :aria-label="`Читать кейс: ${entry.title}`" :to="`/work/${entry.slug}/`">
              Читать кейс <ForwardArrow />
            </NuxtLink>
          </div>
          <CaseFigure :entry="entry" />
        </article>
      </div>
      <NuxtLink class="button button-outline" to="/work/">Все кейсы <ForwardArrow /></NuxtLink>
    </section>

    <section class="home-about" aria-labelledby="home-about-title">
      <h2 id="home-about-title">Интерфейс, данные, результат</h2>
      <div>
        <p>Дорабатываю сценарии на JavaScript, TypeScript, Vue 3 и Nuxt 3. Смотрю на весь путь: что человек делает на экране, какие данные уходят в API и чем подтверждается результат.</p>
        <NuxtLink class="text-link" to="/experience/">Опыт и подход к работе <ForwardArrow /></NuxtLink>
      </div>
    </section>
  </div>
</template>
