<script setup lang="ts">
import { experience, profile } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: 'Обо мне и мой опыт — Вадим Бычков',
  description: 'Опыт Вадима Бычкова в frontend-разработке на Vue 3, Nuxt 3 и React. Рабочий стек и сертификат Case Lab по JavaScript.',
})
</script>

<template>
  <article class="experience-page">
    <header class="page-heading">
      <p class="eyebrow">Вадим Бычков</p>
      <h1>Обо мне</h1>
      <p>Я Вадим Бычков, frontend-разработчик. Работаю с JavaScript и TypeScript и довожу интерфейсные сценарии до интеграции с API и серверной частью.</p>
    </header>
    <section class="about-story" aria-labelledby="about-story-title">
      <h2 id="about-story-title">Какие задачи беру</h2>
      <div>
        <p>Дорабатываю каталоги, конфигураторы и личные кабинеты. Работаю с состоянием интерфейса, обменом с 1С и формами, из которых заявки попадают в CRM. Разбираю ошибки, где виден только симптом: не сохраняется свойство, импорт затрагивает соседний сайт или форма пропускает заявку без проверки.</p>
        <p>Моя часть работы включает и диагностику: смотрю журналы и данные, воспроизвожу сценарий и проверяю, как правка ведёт себя на стенде.</p>
      </div>
    </section>
    <section class="about-story" aria-labelledby="career-title">
      <h2 id="career-title">Опыт работы</h2>
      <dl class="stack career">
        <div>
          <dt>Cetera · веб-разработчик</dt>
          <dd class="career-period">Март 2025 — ноябрь 2026</dd>
          <dd>Делал конфигуратор техники BAUMECH, дорабатывал автомобильный каталог и личный кабинет на Vue 3 и Nuxt 3. Оптимизировал загрузку WordPress-сайта и интегрировал формы с CRM.</dd>
        </div>
        <div>
          <dt>Гринатом · стажировка по React-разработке</dt>
          <dd class="career-period">Октябрь — декабрь 2024</dd>
          <dd>Разработал клиентскую часть внутреннего приложения на React и TypeScript. Использовал Material UI, MobX и React Hooks.</dd>
        </div>
        <div>
          <dt>НПП «Полёт» · техник</dt>
          <dd class="career-period">Ноябрь 2022 — июнь 2024</dd>
          <dd>Работал с данными и участвовал в автоматизации процессов.</dd>
        </div>
      </dl>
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
    <section class="about-story" aria-labelledby="certificate-title">
      <h2 id="certificate-title">Сертификат</h2>
      <figure class="certificate">
        <a :href="`${base}case-lab-javascript.webp`" target="_blank" rel="noopener" aria-label="Открыть сертификат Case Lab по JavaScript в новой вкладке">
          <img :src="`${base}case-lab-javascript.webp`" alt="Сертификат Вадима Бычкова о завершении IT-марафона Case Lab по JavaScript" width="1536" height="1152" loading="lazy" decoding="async">
          <span class="text-link">Открыть в полном размере <span aria-hidden="true">↗</span></span>
        </a>
        <figcaption>IT-марафон Case Lab · JavaScript · сентябрь — декабрь 2024. Сертификат выдан 16 декабря 2024 года.</figcaption>
      </figure>
    </section>
    <div class="actions">
      <a class="button button-outline" :href="profile.github">Мой GitHub <span aria-hidden="true">↗</span></a>
      <a class="button button-primary" :href="`${base}work/`">Посмотреть работы <span aria-hidden="true">↗</span></a>
    </div>
  </article>
</template>
