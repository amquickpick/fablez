// Hand-drawn SVG illustrations. Colours come from CSS classes (see styles/illustrations.css),
// and every animation is started by the `.is-active` class on the parent slide.

export const bank = (extra = '') => `
<svg class="ill ill-bank ${extra}" viewBox="0 0 360 300" role="img" aria-label="Ilustración de una oficina bancaria">
  <ellipse class="f-forest b-shadow" cx="180" cy="276" rx="164" ry="15"/>
  <g class="b-base">
    <rect class="f-mint2" x="44" y="236" width="272" height="20" rx="4"/>
    <rect class="f-g4" x="30" y="252" width="300" height="16" rx="5"/>
  </g>
  <g class="b-cols">
    ${[58, 100, 232, 274]
      .map(
        (x, i) => `<g class="b-col" style="--i:${i}">
      <rect class="f-g4" x="${x}" y="132" width="28" height="104" rx="3"/>
      <rect class="f-g5" x="${x + 6}" y="138" width="4" height="92" rx="2"/>
      <rect class="f-g5" x="${x + 18}" y="138" width="4" height="92" rx="2"/>
      <rect class="f-mint2" x="${x - 4}" y="126" width="36" height="9" rx="2"/>
    </g>`
      )
      .join('')}
    <g class="b-door">
      <rect class="f-teal" x="146" y="150" width="68" height="86" rx="6"/>
      <rect class="f-mint1" x="154" y="160" width="24" height="72" rx="3" opacity=".25"/>
      <rect class="f-mint1" x="182" y="160" width="24" height="72" rx="3" opacity=".25"/>
    </g>
  </g>
  <g class="b-roof">
    <rect class="f-mint2" x="40" y="110" width="280" height="18" rx="3"/>
    <polygon class="f-g4" points="30,114 180,44 330,114"/>
    <polygon class="f-mint1" points="78,104 180,58 282,104"/>
    <circle class="f-forest" cx="180" cy="88" r="12"/>
  </g>
  <g class="b-flag">
    <line class="s-forest" x1="180" y1="46" x2="180" y2="8" stroke-width="3" stroke-linecap="round"/>
    <path class="f-forest b-flag-cloth" d="M181 9 C192 4 200 14 212 10 L212 28 C200 32 192 22 181 27 Z"/>
  </g>
  <g class="b-bulb">
    <circle class="f-white s-teal" cx="304" cy="40" r="20" stroke-width="2.5"/>
    <text class="b-bulb-txt" x="304" y="47" text-anchor="middle">€</text>
    <path class="s-teal" d="M296 62h16M298 68h12" stroke-width="2.5" stroke-linecap="round"/>
    <path class="s-teal b-spark" d="M330 18l8-6M334 34h10M326 4l3-8" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`;

export const shield = `
<svg class="ill ill-shield" viewBox="0 0 200 220" aria-hidden="true">
  <path class="f-g4" d="M100 12 L176 40 V104 C176 152 142 188 100 206 C58 188 24 152 24 104 V40 Z"/>
  <path class="f-g5" d="M100 12 L176 40 V104 C176 152 142 188 100 206 Z" opacity=".55"/>
  <path class="f-mint1 sh-inner" d="M100 36 L152 56 V104 C152 138 130 164 100 178 C70 164 48 138 48 104 V56 Z" opacity=".9"/>
  <g class="sh-lock">
    <rect class="f-teal" x="76" y="96" width="48" height="40" rx="6"/>
    <path class="s-teal" d="M86 96 V84 a14 14 0 0 1 28 0 V96" stroke-width="7" fill="none"/>
    <circle class="f-mint1" cx="100" cy="114" r="5"/>
  </g>
  <g class="sh-badge">
    <circle class="f-forest" cx="152" cy="168" r="24"/>
    <path class="s-white sh-check" d="M140 168 l8 8 l16 -17" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

export const piggy = `
<svg class="ill ill-piggy" viewBox="0 0 240 200" aria-hidden="true">
  <g class="pg-coin">
    <circle class="f-g4 s-forest" cx="132" cy="30" r="18" stroke-width="3"/>
    <text class="pg-coin-txt" x="132" y="37" text-anchor="middle">€</text>
  </g>
  <g class="pg-body">
    <ellipse class="f-g4" cx="120" cy="118" rx="82" ry="58"/>
    <ellipse class="f-g5" cx="120" cy="138" rx="74" ry="36" opacity=".45"/>
    <path class="f-g4" d="M58 84 L50 52 L84 70 Z"/>
    <rect class="f-forest" x="104" y="62" width="34" height="7" rx="3.5"/>
    <circle class="f-forest" cx="76" cy="104" r="5"/>
    <ellipse class="f-mint2" cx="40" cy="122" rx="16" ry="13"/>
    <circle class="f-forest" cx="35" cy="121" r="2.6"/><circle class="f-forest" cx="45" cy="121" r="2.6"/>
    <rect class="f-g5" x="72" y="160" width="20" height="26" rx="6"/>
    <rect class="f-g5" x="146" y="160" width="20" height="26" rx="6"/>
    <path class="s-g5" d="M202 112 c14 -6 18 8 8 12 c-8 3 -6 -10 6 -14" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;

export const people = `
<svg class="ill ill-people" viewBox="0 0 260 200" aria-hidden="true">
  <g class="pp-a">
    <circle class="f-teal" cx="78" cy="62" r="26"/>
    <path class="f-mint2" d="M60 52 c6 -14 30 -14 36 0 c-10 -4 -26 -4 -36 0z" />
    <path class="f-teal" d="M30 190 c0 -50 20 -82 48 -82 s48 32 48 82z"/>
    <rect class="f-mint1" x="96" y="140" width="10" height="44" rx="5" opacity=".7"/>
  </g>
  <g class="pp-b">
    <circle class="f-g4" cx="182" cy="70" r="24"/>
    <path class="f-forest" d="M158 66 c0 -22 48 -22 48 0 c-6 -10 -42 -10 -48 0z"/>
    <path class="f-g4" d="M136 190 c0 -46 18 -76 46 -76 s46 30 46 76z"/>
  </g>
  <path class="s-g5 pp-link" d="M104 40 C124 18 150 18 168 36" stroke-width="3" stroke-dasharray="4 7" fill="none" stroke-linecap="round"/>
  <circle class="f-g4 pp-heart" cx="136" cy="26" r="7"/>
</svg>`;

export const phone = `
<svg class="ill ill-phone" viewBox="0 0 220 300" aria-hidden="true">
  <rect class="f-forest" x="50" y="14" width="120" height="250" rx="22"/>
  <rect class="f-mint1" x="60" y="34" width="100" height="208" rx="10"/>
  <rect class="f-g4" x="70" y="46" width="80" height="44" rx="8"/>
  <path class="s-white" d="M84 60h52M84 70h52M84 80h52" stroke-width="3" opacity=".7"/>
  <rect class="f-mint2" x="70" y="100" width="80" height="12" rx="6"/>
  <rect class="f-mint2" x="70" y="120" width="56" height="12" rx="6"/>
  <circle class="f-white s-g4" cx="110" cy="190" r="22" stroke-width="3"/>
  <path class="s-g5 ph-fp" d="M100 198 c0 -14 20 -14 20 0 M104 202 c0 -10 12 -10 12 0 M110 186 v14" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g class="ph-n ph-n1">
    <rect class="f-white s-g4" x="120" y="44" width="92" height="34" rx="10" stroke-width="2"/>
    <circle class="f-g4" cx="136" cy="61" r="7"/>
    <text class="ph-txt" x="150" y="65">Bizum</text>
  </g>
  <g class="ph-n ph-n2">
    <rect class="f-white s-g4" x="6" y="128" width="96" height="34" rx="10" stroke-width="2"/>
    <circle class="f-teal" cx="22" cy="145" r="7"/>
    <text class="ph-txt" x="34" y="149">Ruralvía</text>
  </g>
  <g class="ph-n ph-n3">
    <rect class="f-white s-g4" x="124" y="214" width="88" height="34" rx="10" stroke-width="2"/>
    <path class="s-forest" d="M134 231 l5 5 l9 -10" stroke-width="3" fill="none" stroke-linecap="round"/>
    <text class="ph-txt" x="152" y="235">TPV</text>
  </g>
</svg>`;

export const leafHouse = `
<svg class="ill ill-eco" viewBox="0 0 260 220" aria-hidden="true">
  <g class="eco-sun">
    <circle class="f-g4" cx="206" cy="46" r="18"/>
    <path class="s-g4" d="M206 14v-8M206 86v-8M174 46h-8M246 46h-8M183 23l-6-6M235 75l-6-6M229 23l6-6M177 75l6-6" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g class="eco-house">
    <rect class="f-mint2" x="48" y="112" width="132" height="90" rx="4"/>
    <polygon class="f-teal" points="36,116 114,56 192,116"/>
    <g class="eco-panel">
      <polygon class="f-forest" points="78,98 116,70 152,98 114,98"/>
      <path class="s-g4" d="M96 84 L134 84 M106 77 L106 98 M124 77 L124 98" stroke-width="1.6" opacity=".9"/>
    </g>
    <rect class="f-teal" x="98" y="152" width="32" height="50" rx="4"/>
    <rect class="f-white" x="62" y="132" width="24" height="22" rx="3"/>
    <rect class="f-white" x="144" y="132" width="24" height="22" rx="3"/>
  </g>
  <g class="eco-leaf">
    <path class="f-g4" d="M206 200 C176 196 172 150 214 128 C236 160 232 196 206 200 Z"/>
    <path class="s-forest" d="M206 200 C208 176 212 156 214 136" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>
  <line class="s-forest" x1="20" y1="203" x2="240" y2="203" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export const scales = `
<svg class="ill ill-scales" viewBox="0 0 260 230" aria-hidden="true">
  <rect class="f-teal" x="124" y="40" width="12" height="160" rx="4"/>
  <rect class="f-g4" x="84" y="196" width="92" height="16" rx="6"/>
  <circle class="f-forest" cx="130" cy="38" r="12"/>
  <g class="sc-beam">
    <rect class="f-g4" x="28" y="34" width="204" height="9" rx="4.5"/>
    <g class="sc-pan sc-pan-l">
      <path class="s-teal" d="M40 40 L18 112 M40 40 L62 112" stroke-width="2.4"/>
      <path class="f-g4" d="M8 112 h64 a32 22 0 0 1 -64 0z"/>
      <text class="sc-txt" x="40" y="128" text-anchor="middle">§</text>
    </g>
    <g class="sc-pan sc-pan-r">
      <path class="s-teal" d="M220 40 L198 112 M220 40 L242 112" stroke-width="2.4"/>
      <path class="f-g4" d="M188 112 h64 a32 22 0 0 1 -64 0z"/>
      <text class="sc-txt" x="220" y="128" text-anchor="middle">€</text>
    </g>
  </g>
</svg>`;

export const wall = `
<svg class="ill ill-wall" viewBox="0 0 220 150" aria-hidden="true">
  ${[0, 1, 2, 3, 4]
    .map((row) =>
      [0, 1, 2, 3]
        .map((c) => {
          const off = row % 2 ? 26 : 0;
          const x = 6 + c * 52 + off;
          if (x > 170) return '';
          return `<rect class="f-g4 wall-brick" style="--i:${(4 - row) * 4 + c}" x="${x}" y="${116 - row * 27}" width="48" height="23" rx="3"/>`;
        })
        .join('')
    )
    .join('')}
</svg>`;

// Small line icons used in cards.
export const icon = {
  pay: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 13h6l-1 8 8-10h-6z"/></svg>',
  crowd: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M11 19c.8-3 2.6-4.5 5-4.5s4.7 1.5 5.5 4.5"/></svg>',
  crypto: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 7.5v9M9.5 8h4a2 2 0 010 4h-4h4.5a2 2 0 010 4H9.5M11 6v2M11 16v2"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-6 8 6v8a1 1 0 01-1 1H5a1 1 0 01-1-1z"/><path d="M10 20v-5h4v5"/></svg>',
  shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9l1.5-4h13L20 9M4 9v10h16V9M4 9c0 1.5 1.3 2.5 2.7 2.5S9.3 10.5 9.3 9c0 1.5 1.2 2.5 2.7 2.5s2.7-1 2.7-2.5c0 1.5 1.2 2.5 2.6 2.5S20 10.5 20 9"/><path d="M10 19v-4h4v4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  euro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 6.5A7 7 0 1017 17.5M4 10h9M4 14h9"/></svg>',
  chip: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
  people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.6 3-5.6 6-5.6s5.4 2 6 5.6"/><path d="M16 5.2a3 3 0 010 5.6M18 14.6c1.6.7 2.6 2.4 3 5.4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-4 6-7 10-9"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
};
