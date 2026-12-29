// Decorative SVG markup kept as strings and injected with dangerouslySetInnerHTML.
// (Pure decoration — no logic — so this keeps the component files clean.)

export const CORNER_SVG = `
  <g fill="none" stroke="#8a9a7f" stroke-width="2" opacity=".8">
    <path d="M10 10 C60 20 90 55 100 110" stroke-width="2.5"/>
    <path d="M10 10 C40 55 55 90 60 140"/>
  </g>
  <g>
    <circle cx="96" cy="108" r="13" fill="#c08a86"/><circle cx="96" cy="108" r="6" fill="#a9655f"/>
    <circle cx="58" cy="138" r="10" fill="#dcc48c"/><circle cx="58" cy="138" r="4.5" fill="#c6a662"/>
    <ellipse cx="40" cy="60" rx="15" ry="7" fill="#8a9a7f" opacity=".85" transform="rotate(35 40 60)"/>
    <ellipse cx="70" cy="40" rx="14" ry="6.5" fill="#5f6f54" opacity=".8" transform="rotate(-20 70 40)"/>
    <ellipse cx="22" cy="100" rx="13" ry="6" fill="#8a9a7f" opacity=".75" transform="rotate(60 22 100)"/>
  </g>`

export const MONOGRAM = `
  <circle cx="50" cy="50" r="46" stroke="#dcc48c" stroke-width="1.5" opacity=".6"/>
  <path d="M50 24 V58 M38 36 H62" stroke="#f3d9a7" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="43" cy="68" r="11" stroke="#f3d9a7" stroke-width="2.4"/>
  <circle cx="57" cy="68" r="11" stroke="#dcc48c" stroke-width="2.4"/>`

export const EMBLEM = `
  <path d="M30 10 V34 M21 19 H39" stroke="#c6a662" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="25" cy="42" r="8" stroke="#c6a662" stroke-width="1.8"/>
  <circle cx="35" cy="42" r="8" stroke="#8a9a7f" stroke-width="1.8"/>`

export const MAP_SVG = `
  <rect width="360" height="200" fill="#eef1e8"/>
  <path d="M0 60 H360 M0 130 H360 M90 0 V200 M240 0 V200" stroke="#dfe4d4" stroke-width="6"/>
  <path d="M0 95 H360" stroke="#e7cfbd" stroke-width="10"/>
  <circle cx="60" cy="40" r="14" fill="#d9e2c9"/><circle cx="300" cy="160" r="20" fill="#d9e2c9"/>
  <path class="route" d="M50 170 C120 150 120 90 200 90 S300 60 316 48" fill="none" stroke="#6e2f3a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="50" cy="170" r="5" fill="#8a9a7f"/>
  <g class="pin" transform="translate(316 48)">
    <path d="M0 0 C-10 -14 -10 -26 0 -26 C10 -26 10 -14 0 0Z" transform="translate(0 2)" fill="#6e2f3a"/>
    <circle cx="0" cy="-16" r="4.5" fill="#f3d9a7"/>
  </g>`

export const pad = (n) => (n < 10 ? '0' : '') + n
