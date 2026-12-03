<script setup lang="ts">
const { app: { baseURL: base }, public: { siteOrigin } } = useRuntimeConfig()
const mark = `${base}monogram.svg`
const route = useRoute()
const canonicalPath = computed(() => base + (route.path === '/' ? '' : route.path.slice(1).replace(/\/?$/, '/')))
const canonical = computed(() => new URL(canonicalPath.value, siteOrigin).href)
const navigation = useTemplateRef<HTMLDetailsElement>('navigation')
const menuToggle = useTemplateRef<HTMLElement>('menuToggle')
const snowEnabled = ref(true)
const snowPreference = 'portfolio-snow'

function toggleSnow() {
  snowEnabled.value = !snowEnabled.value
  try {
    localStorage.setItem(snowPreference, snowEnabled.value ? 'on' : 'off')
  } catch {
    // The button still works for this visit when storage is unavailable.
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0 })
}

function closeMenu() {
  if (!navigation.value?.open) return
  if (navigation.value.contains(document.activeElement)) menuToggle.value?.focus()
  navigation.value.open = false
}

function dismissMenu(event: PointerEvent) {
  if (event.target instanceof Node && !navigation.value?.contains(event.target)) closeMenu()
}

watch(() => route.fullPath, closeMenu)
onMounted(() => {
  document.addEventListener('pointerdown', dismissMenu)
  try {
    snowEnabled.value = localStorage.getItem(snowPreference) !== 'off'
  } catch {
    // Use the default when storage is unavailable.
  }
})
onUnmounted(() => document.removeEventListener('pointerdown', dismissMenu))

useHead(() => ({
  link: [
    { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` },
    { rel: 'icon', type: 'image/png', sizes: '120x120', href: `${base}favicon-120.png` },
    { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: mark },
    { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}apple-touch-icon.png` },
    { rel: 'manifest', href: `${base}site.webmanifest` },
    ...(canonicalPath.value === `${base}not-found/` ? [] : [{
      rel: 'canonical',
      href: canonical.value,
    }]),
  ],
}))
useSeoMeta({
  themeColor: '#f3f2e8',
  ogUrl: () => canonicalPath.value === `${base}not-found/` ? undefined : canonical.value,
})
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header">
    <WinterGarland />
    <div class="header-inner wrap">
      <NuxtLink class="identity" to="/" aria-label="На главную" @click="closeMenu">
        <img :src="mark" alt="" width="40" height="40">
        <svg class="winter-monogram-hat" viewBox="0 0 34 24" aria-hidden="true" focusable="false">
          <path d="M5 17C6 10 8 5 12 3C17 0 23 3 28 9C23 7 20 7 19 10L23 15Z" fill="#b7483b" stroke="#71352e" stroke-width="1.1" stroke-linejoin="round" />
          <path d="M12 4C10 7 9 10 9 13" fill="none" stroke="#e58a70" stroke-width="1.1" stroke-linecap="round" />
          <path d="M5 15C10 13 17 12 22 13C24 13 25 16 23 17C17 17 11 18 6 20C3 21 2 16 5 15Z" fill="#fff8e8" stroke="#71352e" stroke-width="1" />
          <circle cx="28.5" cy="9.5" r="2.65" fill="#fff8e8" stroke="#71352e" stroke-width="1" />
        </svg>
      </NuxtLink>
      <SiteNavigation class="desktop-nav" />
      <details ref="navigation" class="header-menu" @keydown.esc="closeMenu">
        <summary ref="menuToggle" aria-label="Меню">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path class="menu-bars" d="M4 6h16M4 12h16M4 18h16" />
            <path class="menu-cross" d="m6 6 12 12M18 6 6 18" />
          </svg>
        </summary>
        <SiteNavigation @click="closeMenu" />
      </details>
    </div>
  </header>

  <main id="main" class="wrap" tabindex="-1">
    <NuxtPage />
  </main>

  <div class="site-tools">
    <div v-if="route.path !== '/not-found'" class="site-tools-buttons">
      <button class="site-tools-button" type="button" aria-label="Наверх" title="Наверх" @click="scrollToTop">
        <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 16V4m-5 5 5-5 5 5" />
        </svg>
      </button>
      <button
        class="site-tools-button winter-snow-toggle"
        type="button"
        aria-label="Снег"
        :aria-pressed="snowEnabled"
        :title="snowEnabled ? 'Выключить снег' : 'Включить снег'"
        @click="toggleSnow"
      >
        <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" aria-hidden="true">
          <path class="winter-snowflake" d="M10 2.5v15M3.5 6.25l13 7.5m0-7.5-13 7.5M8 4l2 2 2-2m-4 12 2-2 2 2M4.75 8.75l2.7-.75-.75-2.7m8.55 5.95-2.7.75.75 2.7m1.95-5.95-2.7-.75.75-2.7m-8.55 5.95 2.7.75-.75 2.7" />
          <path v-if="!snowEnabled" d="m3 17 14-14" stroke-width="1.6" />
        </svg>
      </button>
    </div>
    <div id="analytics-dock"></div>
  </div>

  <footer id="contact" class="contact">
    <div class="wrap contact-inner">
      <div class="contact-copy">
        <h2>Связаться со мной</h2>
        <p>Расскажите о задаче и ожидаемом результате.</p>
        <AnalyticsConsent />
      </div>
      <ContactForm />
    </div>
  </footer>

  <WinterDecor v-if="snowEnabled && route.path !== '/not-found'" />

  <div class="reading-progress" aria-hidden="true">
    <div class="reading-track">
      <span class="reading-fill"></span>
      <span class="reading-marker">
        <svg class="reading-duck" viewBox="0 0 32 30" focusable="false">
          <path class="duck-foot duck-foot-far" d="M12 23v4h4" />
          <path class="duck-foot" d="M19 23v4h4" />
          <path class="duck-body" d="M5 14c2 2 4 3 7 3h3c1.4 0 2-1 2-2.1v-3a6.5 6.5 0 0 1 12.8-1.4l1.3 1.2-1.9 2.2c-.6 6.3-4.4 10.3-11.4 10.3C9.6 24.2 5.6 21 5 14Z" />
          <path class="duck-wing" d="M10 18c2.8 3 7 3.2 10 .6" />
          <path class="duck-bill" d="m28.2 10.1 3.1 1.5-2.7 1.7" />
          <circle cx="25.4" cy="9.5" r="1" fill="#23382c" />
          <g stroke="#65352e" stroke-width=".65" stroke-linejoin="round">
            <path d="M17.4 6.8c.5-3.1 2.1-7.3 4.8-8.4 2.3-.9 4.2.7 5.2 3.9-2.1-1.6-3.1-1.1-3.9.3l1.9 2.8z" fill="#aa4238" />
            <path d="M16.9 5.7c2.5-.9 5.6-1.5 8.5-1.7 1.4-.1 1.8 1.8.5 2.3-3 .3-5.9.8-8.2 1.7-1.4.5-2-1.8-.8-2.3Z" fill="#fff8e8" />
            <circle cx="27.3" cy="2.4" r="1.35" fill="#fff8e8" />
          </g>
        </svg>
      </span>
    </div>
  </div>
</template>
