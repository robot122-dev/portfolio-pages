<script setup lang="ts">
useSeoMeta({ title: 'Страница не найдена — Вадим Бычков', robots: 'noindex' })
</script>

<template>
  <section class="page-heading not-found">
    <p class="eyebrow">404</p>
    <h1>Страница не найдена</h1>
    <p>Выберите работу в архиве или вернитесь на главную.</p>
    <div class="actions">
      <NuxtLink class="button button-primary" to="/work/">Открыть архив</NuxtLink>
      <NuxtLink class="button button-outline" to="/">На главную</NuxtLink>
    </div>
  </section>
</template>
