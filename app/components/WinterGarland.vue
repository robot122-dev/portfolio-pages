<script setup lang="ts">
const strandDepths = [24, 28, 25, 27]
const colors = ['champagne', 'cranberry', 'frost']
const bulbPoints = [3, 6, 9, 12, 15, 18, 21]
const startX = 5
const endX = 315
const pinY = 7
const segments = 24
const viewWidth = 320
const viewHeight = 56
const impulseLifetime = 1200

interface Impulse {
  strand: number
  position: number
  time: number
  strength: number
}

const garlands = useTemplateRef<HTMLDivElement>('garland-row')
const strandElements = useTemplateRef<SVGSVGElement[]>('strand-elements')
const impulses: Impulse[] = []
const animationTime = shallowRef(0)
let frame = 0
let motion: MediaQueryList | undefined

function displacement(position: number, impulse: Impulse, time: number) {
  const seconds = (time - impulse.time) / 1000
  // The modes of a damped string vanish at both supports.
  let wave = 0
  for (const mode of [1, 2, 3]) {
    const phase = mode * Math.PI
    wave += Math.sin(phase * position) * Math.sin(phase * impulse.position) * Math.sin(12 * mode * seconds) / mode ** 2
  }
  return impulse.strength * Math.exp(-4 * seconds) * wave
}

function restingY(position: number, depth: number) {
  return pinY + 4 * depth * position * (1 - position)
}

const strands = computed(() => strandDepths.map((depth, strand) => {
  const time = animationTime.value
  const active = time ? impulses.filter(impulse => impulse.strand === strand) : []
  const points = Array.from({ length: segments + 1 }, (_, index) => {
    const position = index / segments
    return {
      x: startX + position * (endX - startX),
      y: restingY(position, depth) + active.reduce((y, impulse) => y + displacement(position, impulse, time), 0),
    }
  })

  return {
    path: points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' '),
    bulbs: bulbPoints.map((point, index) => {
      const { x, y } = points[point]!
      const before = points[point - 1]!
      const after = points[point + 1]!
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI
      return {
        color: colors[(index + strand) % colors.length],
        flicker: index === (strand * 2 + 1) % bulbPoints.length,
        transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`,
      }
    }),
  }
}))

function tick(time: number) {
  while (impulses.length && time - impulses[0]!.time >= impulseLifetime) impulses.shift()
  animationTime.value = impulses.length ? time : 0
  frame = impulses.length ? requestAnimationFrame(tick) : 0
}

function nudge(event: PointerEvent) {
  if (event.pointerType === 'touch' || !garlands.value) return
  const time = performance.now()
  if (impulses.length && time - impulses.at(-1)!.time < 160) return
  const row = garlands.value.getBoundingClientRect()
  if (event.clientY < row.top || event.clientY > row.bottom) return

  for (const svg of strandElements.value ?? []) {
    const rect = svg.getBoundingClientRect()
    if (event.clientY < rect.top || event.clientY > rect.bottom ||
        event.clientX < rect.left || event.clientX > rect.right) continue

    const strand = Number(svg.dataset.strand)
    const x = (event.clientX - rect.left) * viewWidth / rect.width
    const position = (x - startX) / (endX - startX)
    if (position <= .04 || position >= .96) return

    const wireY = rect.top + restingY(position, strandDepths[strand]!) * rect.height / viewHeight
    if (Math.abs(event.clientY - wireY) > 7) return

    const strength = Math.min(16, 7 + Math.abs(event.movementY) * .5) * (event.movementY < 0 ? -1 : 1)
    impulses.push({ strand, position, time, strength })
    frame ||= requestAnimationFrame(tick)
    return
  }
}

function stopMotion() {
  cancelAnimationFrame(frame)
  frame = 0
  impulses.length = 0
  animationTime.value = 0
}

function syncMotion() {
  if (motion?.matches) {
    window.addEventListener('pointermove', nudge, { passive: true })
  } else {
    window.removeEventListener('pointermove', nudge)
    stopMotion()
  }
}

onMounted(() => {
  motion = matchMedia('(width > 36rem) and (prefers-reduced-motion: no-preference)')
  motion.addEventListener('change', syncMotion)
  syncMotion()
})

onUnmounted(() => {
  motion?.removeEventListener('change', syncMotion)
  window.removeEventListener('pointermove', nudge)
  stopMotion()
})
</script>

<template>
  <div ref="garland-row" class="winter-garlands wrap" aria-hidden="true">
    <svg
      v-for="(strand, index) in strands"
      :key="index"
      ref="strand-elements"
      :data-strand="index"
      class="winter-garland"
      :viewBox="`0 0 ${viewWidth} ${viewHeight}`"
      focusable="false"
    >
      <defs>
        <radialGradient :id="`winter-bulb-halo-${index}`">
          <stop offset="0" stop-color="#e3be7c" stop-opacity=".8" />
          <stop offset=".35" stop-color="#e3be7c" stop-opacity=".36" />
          <stop offset="1" stop-color="#e3be7c" stop-opacity="0" />
        </radialGradient>
      </defs>
      <path class="winter-wire" :d="strand.path" />
      <g v-for="x in [startX, endX]" :key="x" class="winter-hook" :transform="`translate(${x})`">
        <path d="M0-.4V3.1m0 0a2 2 0 1 0 0 4a2 2 0 1 0 0-4" />
        <circle cy="1.1" r="1.65" />
      </g>
      <g
        v-for="(bulb, bulbIndex) in strand.bulbs"
        :key="bulbIndex"
        class="winter-bulb"
        :class="[`winter-bulb--${bulb.color}`, { 'winter-bulb--flicker': bulb.flicker }]"
        :transform="bulb.transform"
      >
        <rect x="-1.6" y="-1" width="3.2" height="3.4" rx=".7" fill="#455047" />
        <g class="winter-bulb-light">
          <circle cy="5" r="10" :fill="`url(#winter-bulb-halo-${index})`" />
          <path class="winter-lamp" d="M-1.65 2.1C-2.6 3.7-3.25 5.3-2.5 7.2C-2 8.6-1 9.45 0 9.7C1 9.45 2 8.6 2.5 7.2C3.25 5.3 2.6 3.7 1.65 2.1Z" />
          <path d="M-.9 4.2C-1.4 5-1.45 5.8-1.2 6.5" fill="none" stroke="#fffdf4" stroke-width=".8" stroke-linecap="round" />
        </g>
      </g>
    </svg>
  </div>
</template>
