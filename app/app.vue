<script setup lang="ts">
import { profile } from './data/portfolio'

const base = useRuntimeConfig().app.baseURL
const path = useRoute().path
const inArchive = path === '/work' || path.startsWith('/work/')
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header wrap">
    <a class="identity" :href="base">{{ profile.name }}</a>
    <nav aria-label="Основная навигация">
      <a :href="`${base}work/`" :aria-current="inArchive ? 'location' : undefined">Работы</a>
      <a :href="`${base}experience/`" :aria-current="path.startsWith('/experience') ? 'page' : undefined">Обо мне</a>
      <a href="#contact">Контакты</a>
    </nav>
  </header>

  <main id="main" class="wrap" tabindex="-1">
    <NuxtPage />
  </main>

  <footer id="contact" class="contact">
    <div class="wrap contact-inner">
      <div class="contact-copy">
        <h2>Связаться со мной</h2>
        <p>Если нужна помощь с каталогом, интеграцией или поиском причины сбоя, расскажите, что происходит и какой результат нужен.</p>
      </div>
      <address class="contact-links">
        <a :href="`https://t.me/${profile.telegram}`" class="contact-action">
          <span><strong>Написать в Telegram</strong><small>@{{ profile.telegram }}</small></span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
        <a :href="`mailto:${profile.email}`" class="contact-action">
          <span><strong>Отправить письмо</strong><small>{{ profile.email }}</small></span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
      </address>
    </div>
  </footer>
</template>
