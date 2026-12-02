<script setup lang="ts">
import type { ShowcaseProject } from '../data/portfolio'

defineProps<{ projects: readonly ShowcaseProject[] }>()
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <div>
    <p v-if="projects.length > 1" class="mobile-slide-hint">Листайте вправо <ForwardArrow /></p>
    <ul class="showcase" :class="{ 'mobile-slides': projects.length > 1 }" @focusin="revealFocusedSlide">
      <li v-for="project in projects" :key="project.href" class="showcase-card" :class="{ 'showcase-cover': !project.preview }">
        <a class="showcase-primary" :href="project.href">
          <div v-if="project.preview" class="showcase-preview">
            <img :src="`${base}project-previews/${project.preview}`" alt="" loading="lazy" decoding="async">
          </div>
          <h3>{{ project.title }}</h3>
          <span class="showcase-source">{{ project.source }} <ForwardArrow /></span>
        </a>
        <p>{{ project.description }}</p>
        <a v-if="project.figma" class="showcase-secondary" :href="project.figma" :aria-label="`${project.title} в Figma`">Макет в Figma <ForwardArrow /></a>
      </li>
    </ul>
  </div>
</template>
