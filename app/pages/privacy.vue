<script setup lang="ts">
import { profile } from '../data/portfolio'

usePortfolioSeo(
  'Обработка данных — Вадим Бычков',
  'Какие данные обрабатываются на сайте портфолио и как управлять аналитикой.',
  'privacy',
)
useSeoMeta({ robots: 'noindex, follow' })
</script>

<template>
  <article class="experience-page">
    <header class="page-heading">
      <h1>Обработка данных</h1>
      <p>За настройки аналитики на сайте отвечает {{ profile.name }}. По вопросам об обработке данных можно написать на <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>.</p>
    </header>
    <section class="about-story" aria-labelledby="privacy-analytics">
      <h2 id="privacy-analytics">Яндекс Метрика</h2>
      <div>
        <p>Метрика включается после согласия посетителя. Статистика нужна, чтобы понимать, какие разделы открывают и с каких устройств заходят на сайт.</p>
        <p>Яндекс получает сведения о просмотрах, источнике перехода, браузере и устройстве и использует аналитические cookies. Вебвизор, карты кликов и отслеживание ссылок выключены. В счётчике включена маскировка IP-адреса.</p>
        <p>Состав и сроки хранения идентификаторов указаны в <a href="https://yandex.ru/support/metrica/ru/general/cookie-usage.html">справке Метрики о cookies</a>. Обработка данных сервисом описана в <a href="https://yandex.ru/legal/confidential/">политике Яндекса</a>.</p>
      </div>
    </section>
    <section class="about-story" aria-labelledby="privacy-choice">
      <h2 id="privacy-choice">Как изменить выбор</h2>
      <div>
        <p>Сайт запоминает выбор в хранилище браузера. Чтобы отозвать согласие, внизу страницы открой «Настройки аналитики» и выбери «Отключить». За сведениями об обработке или с запросом об удалении данных можно обратиться по указанной выше почте.</p>
      </div>
    </section>
    <section class="about-story" aria-labelledby="privacy-host">
      <h2 id="privacy-host">Хостинг</h2>
      <div>
        <p>Сайт размещён на GitHub Pages. Хостинг журналирует IP-адреса посетителей для безопасности. <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">Как GitHub Pages обрабатывает данные</a>.</p>
      </div>
    </section>
  </article>
</template>
