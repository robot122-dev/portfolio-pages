<script setup lang="ts">
import { profile } from './data/portfolio'

const base = useRuntimeConfig().app.baseURL
const mark = `${base}monogram.svg`
const route = useRoute()
const inArchive = computed(() => route.path === '/work' || route.path.startsWith('/work/'))

useHead({ link: [{ rel: 'icon', type: 'image/svg+xml', href: mark }] })
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header wrap">
    <NuxtLink class="identity" to="/" aria-label="На главную">
      <img :src="mark" alt="" width="40" height="40">
    </NuxtLink>
    <nav aria-label="Основная навигация">
      <NuxtLink to="/work/" :aria-current="inArchive ? 'location' : undefined">Работы</NuxtLink>
      <NuxtLink to="/experience/" :aria-current="route.path.startsWith('/experience') ? 'page' : undefined">Обо мне</NuxtLink>
      <a href="#contact">Контакты <span aria-hidden="true">↓</span></a>
    </nav>
  </header>

  <main id="main" class="wrap" tabindex="-1">
    <NuxtPage />
  </main>

  <footer id="contact" class="contact">
    <div class="wrap contact-inner">
      <div class="contact-copy">
        <h2>Связаться со мной</h2>
        <p>Если нужно доработать интерфейс, подключить API или разобраться со сбоем, расскажите о задаче и ожидаемом результате.</p>
      </div>
      <address class="contact-links">
        <a :href="`https://t.me/${profile.telegram}`" class="contact-action contact-telegram">
          <img :src="`${base}telegram-qr.png`" alt="" width="92" height="92" loading="lazy">
          <span>
            <strong>Написать в Telegram</strong>
            <small>@{{ profile.telegram }}</small>
            <small class="contact-hint">Нажмите или отсканируйте QR</small>
          </span>
          <ForwardArrow class="contact-arrow" />
        </a>
        <a :href="`mailto:${profile.email}`" class="contact-action contact-mail">
          <svg class="mail-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
            <rect x="6" y="10" width="28" height="20" rx="3" fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-width="1.7"/>
            <path class="mail-fold" d="m8 12 10 8a3 3 0 0 0 4 0l10-8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            <path d="m8 28 7-6m17 6-7-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
          <span><strong>Отправить письмо</strong><small>{{ profile.email }}</small></span>
          <ForwardArrow class="contact-arrow" />
        </a>
      </address>
    </div>
  </footer>

  <div class="reading-progress" aria-hidden="true">
    <div class="reading-track">
      <span class="reading-fill"></span>
      <span class="reading-marker">
        <svg class="reading-duck" viewBox="0 0 32 30" focusable="false">
          <path class="duck-foot duck-foot-far" d="M12 23v4h4" />
          <path class="duck-foot" d="M19 23v4h4" />
          <path class="duck-body" d="M5 14c2 2 4 3 7 3h3c1.4 0 2-1 2-2.1v-3a6.5 6.5 0 0 1 12.8-1.4l1.3 1.2-1.9 2.2c-.6 6.3-4.4 10.3-11.4 10.3C9.6 24.2 5.6 21 5 14Z" />
          <path class="duck-wing" d="M10 18c2.8 3 7 3.2 10 .6" />
          <path class="duck-bill" d="m28.2 10.1 3.1 1.5-2.7 1.7" />
          <circle cx="25.4" cy="9.5" r="1" fill="#23382c" />
        </svg>
      </span>
    </div>
  </div>
</template>
