<script setup lang="ts">
import type { WorkEntry } from '../data/portfolio'

defineProps<{ entry: WorkEntry }>()
</script>

<template>
  <figure v-if="'benchmark' in entry" class="case-figure figure-timing" :class="`figure-${entry.slug}`">
    <figcaption><strong>{{ entry.benchmark.title }}</strong><span>{{ entry.benchmark.caption }}</span></figcaption>
    <dl class="measurement">
      <div v-for="sample in entry.benchmark.samples" :key="sample.label">
        <dt>{{ sample.label }}</dt>
        <dd>
          <meter :value="sample.value" min="0" :max="entry.benchmark.max" :aria-label="`${sample.label}: ${sample.value} ${entry.benchmark.unit}`" />
          <strong>{{ sample.value }} {{ entry.benchmark.unit }}</strong>
        </dd>
      </div>
    </dl>
    <div class="chart-axis" aria-hidden="true"><span>0</span><span>{{ entry.benchmark.max }} {{ entry.benchmark.unit }}</span></div>
    <p class="figure-note">{{ entry.benchmark.note }}</p>
  </figure>

  <figure v-else class="case-figure" :class="`figure-${entry.slug}`">
    <figcaption><strong>{{ entry.diagram.title }}</strong><span>{{ entry.diagram.caption }}</span></figcaption>
    <div v-if="entry.slug === 'baumech-configurator'" class="route-preview">
      <span>Пять шагов конфигуратора</span>
      <div class="route-track" aria-hidden="true">
        <span v-for="step in 5" :key="step">{{ step }}</span>
      </div>
    </div>
    <ol class="flow" role="list">
      <li v-for="(step, index) in entry.diagram.steps" :key="step.label">
        <span class="flow-label">{{ step.label }}</span>
        <strong>{{ step.value }}</strong>
        <dl v-if="entry.slug === 'calculator-forms' && index === 2" class="flow-branches">
          <div><dt>Код верен</dt><dd>Сохраняется заявка или создаётся лид.</dd></div>
          <div><dt>Код не прошёл</dt><dd>Обработка прекращается.</dd></div>
        </dl>
        <p v-else>{{ step.note }}</p>
      </li>
    </ol>
    <p v-if="entry.slug === 'vehicle-catalog'" class="flow-return" aria-hidden="true">↶ К той же позиции в выдаче</p>
    <p class="figure-note">{{ entry.diagram.note }}</p>
  </figure>
</template>
