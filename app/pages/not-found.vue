<script setup lang="ts">
const base = useRuntimeConfig().app.baseURL
useSeoMeta({ title: 'Страница не найдена — Вадим Бычков', robots: 'noindex' })
</script>

<template>
  <section>
    <div class="page-heading">
      <h1>Страница не найдена</h1>
      <a class="detail-link" :href="base">Вернуться на главную</a>
    </div>
  </section>
</template>
