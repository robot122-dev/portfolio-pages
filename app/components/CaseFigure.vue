<script setup lang="ts">
import type { WorkEntry } from '../data/portfolio'

defineProps<{ entry: WorkEntry }>()
</script>

<template>
  <figure v-if="entry.slug === 'mobile-details'" class="case-figure figure-timing">
    <figcaption><strong>Раскрытие описания</strong><span>Медиана на локальном стенде</span></figcaption>
    <div class="timing" aria-hidden="true">+24 <small>мс</small></div>
    <dl class="measurement">
      <div v-for="sample in entry.measurements" :key="sample.label">
        <dt>{{ sample.label }}</dt>
        <dd><meter :value="sample.ms" min="0" max="140" :aria-label="`${sample.label}, миллисекунды`" /><strong>{{ sample.ms }} мс</strong></dd>
      </div>
    </dl>
    <p class="figure-note">Сравнение по одной шкале от 0 до 140 мс.</p>
  </figure>

  <figure v-else class="case-figure" :class="`figure-${entry.slug}`">
    <figcaption><strong>{{ entry.diagram.title }}</strong><span>{{ entry.diagram.caption }}</span></figcaption>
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
    <p class="figure-note">{{ entry.diagram.note }}</p>
  </figure>
</template>
