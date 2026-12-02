<script setup lang="ts">
import emblaCarouselVue from 'embla-carousel-vue'

defineProps<{ label: string, list?: boolean, trackClass: string }>()

const [viewport, carousel] = emblaCarouselVue({
  align: 'start',
  active: false,
  breakpoints: {
    '(max-width: 36rem)': { active: true },
    '(prefers-reduced-motion: reduce)': { duration: 0 },
  },
})
const selected = ref(0)
const count = ref(0)

function syncControls() {
  selected.value = carousel.value?.selectedScrollSnap() ?? 0
  count.value = carousel.value?.scrollSnapList().length ?? 0
}

watch(carousel, (api, _, onCleanup) => {
  syncControls()
  api?.on('select', syncControls).on('reInit', syncControls)
  onCleanup(() => api?.off('select', syncControls).off('reInit', syncControls))
})
</script>

<template>
  <div class="mobile-carousel" :class="{ 'carousel-ready': count > 1 }">
    <div ref="viewport" class="carousel-viewport">
      <component :is="list ? 'ul' : 'div'" :class="trackClass" class="carousel-track">
        <slot />
      </component>
    </div>
    <div v-if="count > 1" class="carousel-controls" role="group" :aria-label="label">
      <button type="button" class="carousel-prev" aria-label="Предыдущая карточка" :aria-disabled="selected === 0" @click="carousel?.scrollPrev()">
        <ForwardArrow />
      </button>
      <span class="carousel-counter" role="status">{{ selected + 1 }} / {{ count }}</span>
      <button type="button" aria-label="Следующая карточка" :aria-disabled="selected === count - 1" @click="carousel?.scrollNext()">
        <ForwardArrow />
      </button>
    </div>
  </div>
</template>
