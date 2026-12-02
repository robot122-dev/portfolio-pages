<script setup lang="ts">
const route = useRoute()
const inArchive = computed(() => route.path === '/work' || route.path.startsWith('/work/'))
</script>

<template>
  <nav aria-label="Основная навигация">
    <NuxtLink to="/work/" :aria-current="inArchive ? 'location' : undefined">Работы</NuxtLink>
    <NuxtLink to="/experience/" :aria-current="route.path.startsWith('/experience') ? 'page' : undefined">Обо мне</NuxtLink>
    <a href="#contact">Контакты <span aria-hidden="true">↓</span></a>
  </nav>
</template>
