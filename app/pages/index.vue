<script setup lang="ts">
import { profile, work } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const featured = work.filter(entry => entry.slug === 'baumech-configurator' || entry.slug === 'wordpress-performance')
usePortfolioSeo(
  'Вадим Бычков — фронтенд-разработчик · Портфолио',
  'Портфолио Вадима Бычкова. Разработка веб-интерфейсов, каталогов и конфигураторов, интеграции с CRM и оптимизация сайтов. Рабочие кейсы, опыт и контакты.',
  'home',
  'Вадим Бычков, Vadim Bychkov, фронтенд-разработчик, frontend-разработчик, веб-разработка, портфолио',
)
usePortfolioSchema((site, personId) => [
  {
    '@type': 'WebSite',
    '@id': new URL('#website', site).href,
    url: site.href,
    name: 'Вадим Бычков · Портфолио',
    inLanguage: 'ru',
    publisher: { '@id': personId },
  },
  {
    '@type': 'ProfilePage',
    url: site.href,
    mainEntity: { '@id': personId },
  },
  {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    alternateName: 'Vadim Bychkov',
    jobTitle: profile.role,
    url: site.href,
    image: new URL('portrait.webp', site).href,
    sameAs: [profile.github],
  },
])
</script>

<template>
  <div>
    <section class="hero" aria-labelledby="profile-title">
      <div class="hero-copy">
        <p class="eyebrow">{{ profile.role }}</p>
        <h1 id="profile-title">Вадим<br>Бычков</h1>
        <p class="hero-lead">Делаю сайты и веб-сервисы, люблю игры и увлекаюсь нейросетями. В IT меня привели Half-Life и GTA.</p>
        <div class="actions">
          <NuxtLink class="button button-primary" to="/work/">Смотреть работы <ForwardArrow /></NuxtLink>
          <NuxtLink class="text-link" to="/experience/">Обо мне <ForwardArrow /></NuxtLink>
        </div>
      </div>
      <div class="hero-portrait">
        <img :src="`${base}portrait.webp`" alt="Портрет автора" width="700" height="700" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section class="selected" aria-labelledby="selected-title">
      <div class="section-head">
        <h2 id="selected-title">Избранные работы</h2>
        <NuxtLink class="text-link desktop-link" to="/work/">Весь архив <ForwardArrow /></NuxtLink>
      </div>
      <MobileCarousel label="Листание избранных работ" track-class="featured-slides">
        <article v-for="entry in featured" :key="entry.slug" class="feature" :class="`feature-${entry.slug}`">
          <div class="feature-copy">
            <p class="eyebrow">{{ entry.area }}</p>
            <h3>{{ entry.slug === 'baumech-configurator' ? 'Конфигуратор BAUMECH' : entry.title }}</h3>
            <p>{{ entry.summary }}</p>
            <NuxtLink class="button button-outline" :aria-label="`Читать кейс: ${entry.title}`" :to="`/work/${entry.slug}/`">
              Читать кейс <ForwardArrow />
            </NuxtLink>
          </div>
          <CaseFigure :entry="entry" />
        </article>
      </MobileCarousel>
      <NuxtLink class="button button-outline" to="/work/">Все кейсы <ForwardArrow /></NuxtLink>
    </section>

    <section class="home-about" aria-labelledby="home-about-title">
      <h2 id="home-about-title">Интерфейс, данные, результат</h2>
      <div>
        <p>После возврата из карточки фильтры должны сохраниться, а отправленная заявка должна дойти до CRM. Такие детали проверяю на стенде, проходя тот же путь, что и пользователь.</p>
        <NuxtLink class="text-link" to="/experience/">Опыт и подход к работе <ForwardArrow /></NuxtLink>
      </div>
    </section>
  </div>
</template>
