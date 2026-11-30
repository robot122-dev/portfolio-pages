<script setup lang="ts">
const base = useRuntimeConfig().app.baseURL
useSeoMeta({ title: 'Страница не найдена — Вадим Бычков', robots: 'noindex' })
</script>

<template>
  <section class="page-heading not-found">
    <p class="eyebrow">404</p>
    <h1>Страница не найдена</h1>
    <p>Выберите работу в архиве или вернитесь на главную.</p>
    <div class="actions">
      <a class="button button-primary" :href="`${base}work/`">Открыть архив</a>
      <a class="button button-outline" :href="base">На главную</a>
    </div>
  </section>
</template>
