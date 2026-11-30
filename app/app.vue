<script setup lang="ts">
import { profile } from './data/portfolio'

const base = useRuntimeConfig().app.baseURL
const path = useRoute().path
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header wrap">
    <a class="identity" :href="base">{{ profile.name }}</a>
    <nav aria-label="Основная навигация">
      <a :href="`${base}experience/`" :aria-current="path.startsWith('/experience') ? 'page' : undefined">Опыт</a>
      <a href="#contact">Контакты</a>
    </nav>
  </header>
  <main id="main" class="wrap" tabindex="-1">
    <NuxtPage />
  </main>
  <footer id="contact" class="site-footer wrap">
    <div>
      <h2>Связаться</h2>
      <p>По работе и сотрудничеству</p>
    </div>
    <address>
      <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      <a :href="`https://t.me/${profile.telegram}`">Telegram @{{ profile.telegram }}</a>
    </address>
  </footer>
</template>
