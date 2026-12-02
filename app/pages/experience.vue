<script setup lang="ts">
import PhotoSwipeLightbox from 'photoswipe/lightbox'
import 'photoswipe/style.css'
import { designProjects, experience, profile } from '../data/portfolio'

const base = useRuntimeConfig().app.baseURL
const page = useTemplateRef('page')
const lightbox = new PhotoSwipeLightbox({
  children: 'a',
  pswpModule: () => import('photoswipe'),
  showHideAnimationType: 'fade',
  closeTitle: 'Закрыть просмотр',
  zoomTitle: 'Изменить масштаб',
  arrowPrevTitle: 'Предыдущая страница',
  arrowNextTitle: 'Следующая страница',
  errorMsg: 'Не удалось загрузить изображение',
})

onMounted(() => {
  lightbox.options.gallery = page.value?.querySelectorAll<HTMLElement>('.certificate')
  lightbox.init()
})
onBeforeUnmount(() => lightbox.destroy())
lightbox.on('afterInit', () => {
  lightbox.pswp?.element?.setAttribute('aria-label', 'Просмотр документа')
  lightbox.pswp?.element?.setAttribute('aria-modal', 'true')
})
lightbox.addFilter('domItemData', (item, _, link) => {
  item.alt ||= link.getAttribute('aria-label') || ''
  return item
})

usePortfolioSeo(
  'Опыт веб-разработки и дизайн — Вадим Бычков',
  'Опыт Вадима Бычкова в разработке интерфейсов и интеграциях. JavaScript, TypeScript, Vue, Nuxt, 1С-Битрикс, WordPress и учебные проекты по дизайну.',
  'experience',
  'Вадим Бычков, опыт работы, JavaScript, TypeScript, Vue, Nuxt, PHP, 1С-Битрикс, WordPress, Figma',
)
usePortfolioSchema((site, personId) => [{
  '@type': 'AboutPage',
  url: new URL('experience/', site).href,
  name: 'Опыт веб-разработки и дизайн — Вадим Бычков',
  mainEntity: { '@id': personId },
}])
</script>

<template>
  <article ref="page" class="experience-page">
    <header class="page-heading">
      <h1>Обо мне</h1>
      <p>Разрабатываю интерфейсы на JavaScript и TypeScript и довожу их до интеграции с API и серверной частью.</p>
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
        <p><strong>Использую AI-инструменты в разработке.</strong> Результат сверяю с исходным кодом, журналами и измерениями.</p>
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
    <section id="education" class="about-story" aria-labelledby="education-title">
      <h2 id="education-title">Образование</h2>
      <dl class="stack career">
        <div>
          <dt>Нижегородский государственный архитектурно-строительный университет</dt>
          <dd class="career-period">Бакалавриат · Оканчиваю в феврале 2027 года</dd>
          <dd>Информационные технологии бизнеса · Программная инженерия</dd>
        </div>
        <div>
          <dt>Нижегородский радиотехнический колледж</dt>
          <dd class="career-period">Среднее профессиональное образование · 2021</dd>
          <dd>Программирование в компьютерных системах · техник-программист</dd>
        </div>
      </dl>
    </section>
    <section class="about-story" aria-labelledby="certificate-title">
      <h2 id="certificate-title">Сертификат</h2>
      <figure class="certificate">
        <a :href="`${base}case-lab-javascript.webp`" data-pswp-width="1536" data-pswp-height="1152" aria-label="Посмотреть сертификат Case Lab по JavaScript">
          <img :src="`${base}case-lab-javascript.webp`" alt="Сертификат о завершении IT-марафона Case Lab по JavaScript" width="1536" height="1152" loading="lazy" decoding="async">
          <span class="text-link">Посмотреть сертификат <ForwardArrow /></span>
        </a>
        <figcaption>IT-марафон Case Lab · JavaScript · сентябрь — декабрь 2024. Сертификат выдан 16 декабря 2024 года.</figcaption>
      </figure>
    </section>
    <section class="about-story" aria-labelledby="diploma-title">
      <h2 id="diploma-title">Диплом по дизайну</h2>
      <figure class="certificate">
        <a :href="`${base}yandex-design-diploma-1.webp`" data-pswp-width="2100" data-pswp-height="1485" aria-label="Посмотреть диплом Яндекс Практикума по графическому дизайну">
          <img :src="`${base}yandex-design-diploma-1.webp`" alt="Обложка диплома Яндекс Практикума по графическому дизайну" width="2100" height="1485" loading="lazy" decoding="async">
          <span class="text-link">Посмотреть диплом <ForwardArrow /></span>
        </a>
        <a :href="`${base}yandex-design-diploma-2.webp`" data-pswp-width="2100" data-pswp-height="1485" aria-label="Программа обучения и отметки о зачётах на второй странице диплома">
          <span class="text-link">Программа обучения <ForwardArrow /></span>
        </a>
        <figcaption>Яндекс Практикум · «Графический дизайнер и основы фриланса» · 256 часов · 4 сентября 2023 года.</figcaption>
      </figure>
    </section>
    <section class="about-story" aria-labelledby="design-projects-title">
      <h2 id="design-projects-title">Учебные работы по дизайну</h2>
      <div>
        <p>В Яндекс Практикуме изучал типографику, композицию, цвет и работу с референсами. Здесь собраны задания курса по вёрстке статей, визуальной коммуникации и оформлению презентаций.</p>
        <ProjectCards :projects="designProjects" label="Листание учебных работ" />
      </div>
    </section>
    <div class="actions">
      <a class="button button-outline" :href="profile.github">Мой GitHub <ForwardArrow /></a>
      <NuxtLink class="button button-primary" to="/work/">Посмотреть работы <ForwardArrow /></NuxtLink>
    </div>
  </article>
</template>
