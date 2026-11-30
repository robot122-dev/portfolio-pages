<script setup lang="ts">
import { profile, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const [investigation, experiment] = work

useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description: 'Избранные задачи Вадима Бычкова: каталоги, интеграции и диагностика веб-проектов.',
})
</script>

<template>
  <section class="cover layout" aria-labelledby="profile-title">
    <h1 id="profile-title">{{ profile.name }}</h1>
    <div class="cover-aside">
      <p class="role">{{ profile.role }}</p>
      <p class="focus">{{ profile.focus }}</p>
    </div>
  </section>

  <article class="feature layout" aria-labelledby="feature-title">
    <div class="case-intro">
      <h2 id="feature-title">{{ investigation.title }}</h2>
      <p>{{ investigation.summary }}</p>
      <a class="case-link" :href="`${base}work/${investigation.slug}/`">
        Читать разбор <span aria-hidden="true">→</span>
      </a>
    </div>

    <figure class="signal">
      <figcaption>Массовое сохранение товаров</figcaption>
      <ol class="signal-flow">
        <li>
          <span class="signal-label">В журнале</span>
          <strong>HTTP 500</strong>
          <p>Сбой в рабочем магазине</p>
        </li>
        <li>
          <span class="signal-label">В коде</span>
          <strong>2 формата</strong>
          <p>Админка и обмен с 1С</p>
        </li>
        <li>
          <span class="signal-label">На стенде</span>
          <strong>HTTP 200</strong>
          <p>Два товара сохранены</p>
        </li>
      </ol>
      <div class="signal-note">Значения двух товаров сверили с БД</div>
    </figure>
  </article>

  <section class="experiment layout" aria-labelledby="experiment-title">
    <div class="case-intro">
      <h2 id="experiment-title">{{ experiment.title }}</h2>
      <p>Убрали анимацию в тестовом варианте, измерили задержку и оставили текущую реализацию.</p>
      <a class="case-link" :href="`${base}work/${experiment.slug}/`">
        Как сравнивали <span aria-hidden="true">→</span>
      </a>
    </div>
    <figure class="benchmark">
      <figcaption>Медиана задержки раскрытия на локальном стенде</figcaption>
      <dl class="measurement">
        <div v-for="sample in experiment.measurements" :key="sample.label">
          <dt>{{ sample.label }}</dt>
          <dd><meter :value="sample.ms" min="0" max="140" :aria-label="sample.label" /> <strong>{{ sample.ms }} мс</strong></dd>
        </div>
      </dl>
      <div class="measurement-scale" aria-hidden="true"><span>0</span><span>70</span><span>140 мс</span></div>
    </figure>
  </section>
</template>
