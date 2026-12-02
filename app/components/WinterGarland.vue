<script setup lang="ts">
const bulbs = [
  [12, 61, 22, 'amber'],
  [43, 68, 8, 'rose'],
  [77, 67, -10, 'mint'],
  [111, 57, -19, 'amber'],
  [143, 44, -21, 'rose'],
  [175, 33, -13, 'mint'],
  [208, 29, 1, 'amber'],
  [241, 29, -3, 'rose'],
  [273, 24, -12, 'mint'],
  [305, 14, -18, 'amber'],
  [334, 5, -16, 'rose'],
] as const
</script>

<template>
  <svg class="winter-garland" viewBox="0 0 350 84" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="winter-bulb-halo">
        <stop offset="0" stop-color="#fff4b8" stop-opacity=".95" />
        <stop offset=".38" stop-color="#efbb59" stop-opacity=".55" />
        <stop offset="1" stop-color="#efbb59" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path class="winter-wire" d="M-2 53C45 81 85 71 119 54C156 35 178 26 213 29S276 28 308 13Q334 2 352 1" />
    <g
      v-for="([x, y, angle, color], index) in bulbs"
      :key="x"
      class="winter-bulb"
      :class="[`winter-bulb--${color}`, { 'winter-bulb--flicker': index === 1 || index === 5 || index === 8 }]"
      :transform="`translate(${x} ${y}) rotate(${angle})`"
    >
      <rect x="-1.5" y="-.5" width="3" height="3.2" rx=".7" fill="#455d4a" />
      <g class="winter-bulb-light">
        <circle cy="5" r="9" fill="url(#winter-bulb-halo)" />
        <path class="winter-lamp" d="M-1.6 2.3C-3 4-2.5 8.2 0 8.8C2.5 8.2 3 4 1.6 2.3Z" />
        <path d="M-.7 4.3v1.2" stroke="#fffdf2" stroke-width=".65" stroke-linecap="round" />
      </g>
    </g>
  </svg>
</template>
