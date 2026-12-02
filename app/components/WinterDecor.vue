<template>
  <div class="winter-decor" aria-hidden="true">
    <svg
      v-for="edge in ['left', 'right']"
      :key="edge"
      class="winter-garland"
      :class="`winter-garland--${edge}`"
      viewBox="0 0 26 180"
      focusable="false"
    >
      <path
        d="M7 0C4 13 3 18 8 29s9 19 7 29S5 75 6 87s11 18 12 28-8 22-9 33 2 23 4 31"
        fill="none"
        stroke="#455d4a"
        stroke-opacity=".66"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <g class="winter-bulb winter-bulb--amber" transform="translate(7 27) rotate(-22)">
        <ellipse cy="4" rx="7" ry="8" class="winter-halo" />
        <rect x="-1.2" y="-1" width="2.4" height="2.5" rx=".65" class="winter-socket" />
        <ellipse cy="4" rx="2.15" ry="3.1" class="winter-lamp" />
      </g>
      <g class="winter-bulb winter-bulb--rose winter-bulb--flicker" transform="translate(15 55) rotate(-19)">
        <ellipse cy="4" rx="7" ry="8" class="winter-halo" />
        <rect x="-1.2" y="-1" width="2.4" height="2.5" rx=".65" class="winter-socket" />
        <ellipse cy="4" rx="2.15" ry="3.1" class="winter-lamp" />
      </g>
      <g class="winter-bulb winter-bulb--mint" transform="translate(6 83) rotate(25)">
        <ellipse cy="4" rx="7" ry="8" class="winter-halo" />
        <rect x="-1.2" y="-1" width="2.4" height="2.5" rx=".65" class="winter-socket" />
        <ellipse cy="4" rx="2.15" ry="3.1" class="winter-lamp" />
      </g>
      <g class="winter-bulb winter-bulb--amber winter-bulb--flicker" transform="translate(17 111) rotate(-23)">
        <ellipse cy="4" rx="7" ry="8" class="winter-halo" />
        <rect x="-1.2" y="-1" width="2.4" height="2.5" rx=".65" class="winter-socket" />
        <ellipse cy="4" rx="2.15" ry="3.1" class="winter-lamp" />
      </g>
      <g class="winter-bulb winter-bulb--rose" transform="translate(9 147) rotate(21)">
        <ellipse cy="4" rx="7" ry="8" class="winter-halo" />
        <rect x="-1.2" y="-1" width="2.4" height="2.5" rx=".65" class="winter-socket" />
        <ellipse cy="4" rx="2.15" ry="3.1" class="winter-lamp" />
      </g>
    </svg>
    <div class="winter-snow">
      <span v-for="flake in 12" :key="flake" />
    </div>
  </div>
</template>
