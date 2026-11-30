<script setup lang="ts">
import { profile, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: 'Вадим Бычков — PHP-разработчик',
  description: 'Избранные задачи Вадима Бычкова: каталоги, интеграции и диагностика веб-проектов.',
})
</script>

<template>
  <section class="hero" aria-labelledby="profile-title">
    <div class="intro">
      <p class="role">{{ profile.role }}</p>
      <h1 id="profile-title">{{ profile.name }}</h1>
      <p class="focus">{{ profile.focus }}</p>
      <a class="primary-link" :href="`${base}experience/`">Посмотреть опыт</a>
    </div>

    <article class="feature" aria-labelledby="feature-title">
      <h2 id="feature-title">{{ work[0].title }}</h2>
      <dl class="trace">
        <div><dt>Журнал</dt><dd>Ошибки массового сохранения в рабочем магазине.</dd></div>
        <div><dt>Код</dt><dd>Два обработчика получали свойство в разных форматах.</dd></div>
        <div><dt>Стенд</dt><dd>Сохранили два товара и сверили данные с базой.</dd></div>
      </dl>
      <a class="detail-link" :href="`${base}work/${work[0].slug}/`">Читать разбор</a>
    </article>
  </section>

  <section class="experiment" aria-labelledby="experiment-title">
    <div>
      <h2 id="experiment-title">{{ work[1].title }}</h2>
      <p>{{ work[1].summary }} Замер убедил оставить текущую реализацию.</p>
      <a class="detail-link" :href="`${base}work/${work[1].slug}/`">Как сравнивали</a>
    </div>
    <figure>
      <figcaption>Медиана задержки раскрытия на локальном стенде</figcaption>
      <dl class="measurement">
        <div><dt>Текущая версия</dt><dd>100 мс</dd></div>
        <div><dt>Без анимации</dt><dd>124 мс</dd></div>
      </dl>
    </figure>
  </section>
</template>
