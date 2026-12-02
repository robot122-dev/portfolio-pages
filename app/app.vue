<script setup lang="ts">
import { profile } from './data/portfolio'

const { app: { baseURL: base }, public: { siteOrigin } } = useRuntimeConfig()
const mark = `${base}monogram.svg`
const route = useRoute()
const canonicalPath = computed(() => base + (route.path === '/' ? '' : route.path.slice(1).replace(/\/?$/, '/')))
const canonical = computed(() => new URL(canonicalPath.value, siteOrigin).href)
const navigation = useTemplateRef<HTMLDetailsElement>('navigation')
const menuToggle = useTemplateRef<HTMLElement>('menuToggle')

function closeMenu() {
  if (!navigation.value?.open) return
  if (navigation.value.contains(document.activeElement)) menuToggle.value?.focus()
  navigation.value.open = false
}

function dismissMenu(event: PointerEvent) {
  if (event.target instanceof Node && !navigation.value?.contains(event.target)) closeMenu()
}

watch(() => route.fullPath, closeMenu)
onMounted(() => document.addEventListener('pointerdown', dismissMenu))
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
    <div class="header-inner wrap">
      <NuxtLink class="identity" to="/" aria-label="На главную" @click="closeMenu">
        <img :src="mark" alt="" width="40" height="40">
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

  <footer id="contact" class="contact">
    <div class="wrap contact-inner">
      <div class="contact-copy">
        <h2>Связаться со мной</h2>
        <p>Расскажите о задаче и ожидаемом результате.</p>
        <AnalyticsConsent />
        <NuxtLink class="privacy-link" to="/privacy/">Обработка данных</NuxtLink>
      </div>
      <address class="contact-links">
        <a :href="`https://t.me/${profile.telegram}`" class="contact-action contact-telegram">
          <span>
            <strong>Telegram</strong>
            <small>@{{ profile.telegram }}</small>
          </span>
          <img :src="`${base}telegram-qr.svg`" alt="" width="84" height="84" loading="lazy">
        </a>
        <a :href="`mailto:${profile.email}`" class="contact-action contact-mail">
          <span><strong>Почта</strong><small>{{ profile.email }}</small></span>
          <svg class="mail-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
            <rect x="6" y="10" width="28" height="20" rx="3" fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-width="1.7"/>
            <path class="mail-fold" d="m8 12 10 8a3 3 0 0 0 4 0l10-8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            <path d="m8 28 7-6m17 6-7-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        </a>
      </address>
    </div>
  </footer>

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
        </svg>
      </span>
    </div>
  </div>
</template>
