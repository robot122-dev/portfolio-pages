<script setup lang="ts">
const bulbs = [
  [19, 38, -10, 'champagne'],
  [50, 40, 3, 'cranberry'],
  [81, 37, 12, 'frost'],
  [112, 28, 19, 'champagne'],
  [143, 19, 13, 'cranberry'],
  [174, 16, 1, 'frost'],
  [206, 18, -4, 'champagne'],
  [237, 17, 7, 'cranberry'],
  [268, 11, 14, 'frost'],
  [298, 5, 8, 'champagne'],
] as const
</script>

<template>
  <svg class="winter-garland" viewBox="0 0 320 56" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="winter-bulb-halo">
        <stop offset="0" stop-color="#e3be7c" stop-opacity=".8" />
        <stop offset=".35" stop-color="#e3be7c" stop-opacity=".36" />
        <stop offset="1" stop-color="#e3be7c" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path class="winter-wire" d="M0 33C39 45 76 42 112 28S171 14 206 18S271 8 320 3" />
    <g
      v-for="([x, y, angle, color], index) in bulbs"
      :key="x"
      class="winter-bulb"
      :class="[`winter-bulb--${color}`, { 'winter-bulb--flicker': index === 1 || index === 5 || index === 8 }]"
      :transform="`translate(${x} ${y}) rotate(${angle})`"
    >
      <rect x="-1.6" y="-1" width="3.2" height="3.4" rx=".7" fill="#455047" />
      <g class="winter-bulb-light">
        <circle cy="5" r="10" fill="url(#winter-bulb-halo)" />
        <path class="winter-lamp" d="M-1.65 2.1C-2.6 3.7-3.25 5.3-2.5 7.2C-2 8.6-1 9.45 0 9.7C1 9.45 2 8.6 2.5 7.2C3.25 5.3 2.6 3.7 1.65 2.1Z" />
        <path d="M-.9 4.2C-1.4 5-1.45 5.8-1.2 6.5" fill="none" stroke="#fffdf4" stroke-width=".8" stroke-linecap="round" />
      </g>
    </g>
  </svg>
</template>
