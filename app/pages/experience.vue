<script setup lang="ts">
import { experience } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: 'Обо мне и мой опыт — Вадим Бычков',
  description: 'Опыт Вадима Бычкова в PHP-разработке, работе с 1С-Битрикс, интеграциях и диагностике веб-проектов.',
})
</script>

<template>
  <article class="experience-page">
    <header class="page-heading">
      <h1>Обо мне</h1>
      <p>Я Вадим Бычков, PHP-разработчик. Занимаюсь развитием и поддержкой веб-проектов на 1С-Битрикс.</p>
    </header>
    <section class="about-story" aria-labelledby="about-story-title">
      <h2 id="about-story-title">Какие задачи беру</h2>
      <div>
        <p>Работаю с товарными каталогами, обменом с 1С и формами, из которых заявки попадают в CRM. Разбираю ошибки, где виден только симптом: не сохраняется свойство, импорт затрагивает соседний сайт или форма пропускает заявку без проверки.</p>
        <p>Моя часть работы включает и диагностику: смотрю журналы и данные, воспроизвожу сценарий и проверяю, как правка ведёт себя на стенде.</p>
      </div>
    </section>
    <section class="about-story" aria-labelledby="practice-title">
      <h2 id="practice-title">Как работаю</h2>
      <div>
        <p>Сначала выясняю, где расходятся ожидание и данные. Затем проверяю изменение в сценарии, где возникла ошибка, и фиксирую, что подтверждено. Если идея обещает ускорение, сравниваю варианты в одинаковых условиях.</p>
        <p>Использую AI-инструменты в разработке. Результат сверяю с исходным кодом, журналами и измерениями.</p>
      </div>
    </section>
    <section class="about-story" aria-labelledby="stack-title">
      <h2 id="stack-title">Рабочий стек</h2>
      <dl class="stack">
        <div v-for="[area, details] in experience" :key="area">
          <dt>{{ area }}</dt>
          <dd>{{ details }}</dd>
        </div>
      </dl>
    </section>
    <a class="button button-primary" :href="`${base}work/`">Посмотреть работы <span aria-hidden="true">↗</span></a>
  </article>
</template>
