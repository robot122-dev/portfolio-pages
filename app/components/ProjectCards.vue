<script setup lang="ts">
import type { ShowcaseProject } from '../data/portfolio'

defineProps<{ projects: readonly ShowcaseProject[], label: string }>()
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <MobileCarousel :label="label" track-class="showcase" list>
    <li v-for="project in projects" :key="project.href" class="showcase-card" :class="{ 'showcase-cover': !project.preview }">
      <a class="showcase-primary" :href="project.href">
        <div v-if="project.preview" class="showcase-preview" aria-hidden="true">
          <img class="showcase-preview-backdrop" :src="`${base}project-previews/${project.preview}`" alt="" loading="lazy" decoding="async" fetchpriority="low">
          <img class="showcase-preview-image" :src="`${base}project-previews/${project.preview}`" alt="" loading="lazy" decoding="async" fetchpriority="low">
        </div>
        <h3>{{ project.title }}</h3>
        <span class="showcase-source">{{ project.source }} <ForwardArrow /></span>
      </a>
      <p>{{ project.description }}</p>
      <a v-if="project.figma" class="showcase-secondary" :href="project.figma" :aria-label="`${project.title} в Figma`">Макет в Figma <ForwardArrow /></a>
    </li>
  </MobileCarousel>
</template>
