<script setup lang="ts">
import { profile } from '../data/portfolio'

const dialog = useTemplateRef('dialog')
const open = ref(false)

function show(event: MouseEvent) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.value?.showModal) return
  dialog.value.showModal()
  open.value = true
  event.preventDefault()
}
</script>

<template>
  <a :href="profile.contactForm" class="contact-action" @click="show">
    <span><strong>Написать</strong><small>Форма обратной связи</small></span>
    <ForwardArrow />
  </a>
  <dialog ref="dialog" class="contact-dialog" aria-labelledby="contact-dialog-title" @close="open = false">
    <header class="contact-dialog-head">
      <h2 id="contact-dialog-title">Написать мне</h2>
      <button type="button" aria-label="Закрыть форму" autofocus @click="dialog?.close()">
        <span aria-hidden="true">×</span>
      </button>
    </header>
    <iframe
      v-if="open"
      :src="`${profile.contactForm}?iframe=1`"
      title="Форма обратной связи Яндекса"
      referrerpolicy="no-referrer"
      sandbox="allow-forms allow-scripts allow-same-origin"
    />
    <div class="contact-dialog-links">
      <NuxtLink to="/privacy/" @click="dialog?.close()">Обработка данных</NuxtLink>
      <a :href="profile.contactForm" target="_blank" rel="noopener">Открыть в Яндекс Формах</a>
    </div>
  </dialog>
</template>
