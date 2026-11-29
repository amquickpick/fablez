import { bank, shield, piggy, people, phone, leafHouse, scales, wall, icon } from './svg.js';

const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};
const BASE = env.BASE_URL || './';
export const media = (file) => `${BASE}media/${file}`;

// Sections drive the progress bar colour and the label in the dock.
export const sections = {
  inicio: 'Inicio',
  porter: '5 Fuerzas de Porter',
  pestel: 'Análisis PESTEL',
  dafo: 'Análisis DAFO',
  cierre: 'Conclusión',
};

/* ---------- small building blocks ---------- */

const a = (d) => `data-a style="--d:${d}"`;

const head = (kicker, title, d = 0) => `
  <header class="s-head">
    <p class="kicker" ${a(d)}>${kicker}</p>
    <h2 class="s-title" ${a(d + 1)}>${title}</h2>
  </header>`;

const meter = (level, word, d) => `
  <div class="meter" ${a(d)} role="img" aria-label="Intensidad de la fuerza: ${word}">
    <span class="meter__label">Intensidad</span>
    <span class="meter__dots" style="--lvl:${level}">
      ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= level ? 'on' : ''}" style="--n:${n}"></i>`).join('')}
    </span>
    <b class="meter__word">${word}</b>
  </div>`;

const tag = (kind) =>
  kind === 'op'
    ? '<span class="tag tag--op">Oportunidad</span>'
    : '<span class="tag tag--risk">Reto</span>';

const corner = (pos) => `<span class="arc arc--${pos}" aria-hidden="true"></span>`;

const forceNames = [
  'Rivalidad entre competidores',
  'Nuevos entrantes',
  'Productos sustitutivos',
  'Poder de los clientes',
  'Poder de los proveedores',
];

const pestel = [
  ['P', 'Político'],
  ['E', 'Económico'],
  ['S', 'Social'],
  ['T', 'Tecnológico'],
  ['E', 'Ecológico'],
  ['L', 'Legal'],
];

/* ---------- the slides ---------- */

export const slides = [
  /* 1 · Portada */
  {
    id: 'portada',
    section: 'inicio',
    title: 'Portada',
    html: `
    ${corner('tl')}${corner('br')}
    <div class="frame cover">
      <div class="cover__art" ${a(1)}>${bank('ill-bank--cover')}</div>
      <div class="cover__text">
        <div class="cover__brand" ${a(2)}>
          <img class="cover__symbol" src="${media('logo-simbolo.png')}" alt="" width="324" height="270" />
          <img class="cover__wordmark" src="${media('logo-texto.png')}" alt="Caixa Popular" width="500" height="201" />
        </div>
        <h1 class="cover__title" ${a(3)}>Una cooperativa de barrio en <em>El Cabañal</em></h1>
        <p class="cover__sub" ${a(4)}>Análisis estratégico de la oficina de la calle de la Reina, 75</p>
        <p class="pill" ${a(5)}>Trabajo hecho por Julia y Tim</p>
        <p class="cover__go" ${a(6)}>Pulsa <kbd class="kbd-ic">${icon.arrow}</kbd> o desliza para empezar</p>
      </div>
    </div>`,
  },

  /* 2 · Índice */
  {
    id: 'indice',
    section: 'inicio',
    title: 'Índice',
    html: `
    <div class="frame toc">
      <div class="toc__intro">
        <h2 class="s-title s-title--xl" ${a(0)}>Índice</h2>
        <p class="lead" ${a(1)}>Toca cualquier punto para ir directamente a él.</p>
      </div>
      <ol class="toc__list">
        <li ${a(2)}>
          <button class="toc__item" data-goto="3"><span class="toc__n">01</span><span class="toc__t">Introducción</span>${icon.arrow}</button>
        </li>
        <li ${a(3)}>
          <button class="toc__item" data-goto="4"><span class="toc__n">02</span><span class="toc__t">Las 5 Fuerzas de Porter</span>${icon.arrow}</button>
          <div class="toc__chips">
            ${forceNames.map((f, i) => `<button class="chip" data-goto="${5 + i}">${f}</button>`).join('')}
          </div>
        </li>
        <li ${a(4)}>
          <button class="toc__item" data-goto="10"><span class="toc__n">03</span><span class="toc__t">Análisis PESTEL</span>${icon.arrow}</button>
          <div class="toc__chips">
            ${pestel.map(([l, w], i) => `<button class="chip" data-goto="${11 + i}"><b>${l}</b> ${w}</button>`).join('')}
          </div>
        </li>
        <li ${a(5)}>
          <button class="toc__item" data-goto="17"><span class="toc__n">04</span><span class="toc__t">Análisis DAFO</span>${icon.arrow}</button>
        </li>
        <li ${a(6)}>
          <button class="toc__item" data-goto="19"><span class="toc__n">05</span><span class="toc__t">Conclusión y vídeo</span>${icon.arrow}</button>
        </li>
      </ol>
    </div>`,
  },

  /* 3 · Introducción */
  {
    id: 'intro',
    section: 'inicio',
    title: 'Introducción',
    html: `
    ${corner('tr')}
    <div class="frame intro">
      <div class="intro__q">
        <p class="kicker" ${a(0)}>Introducción</p>
        <h2 class="s-title s-title--xl" ${a(1)}>¿Qué es Caixa&nbsp;Popular?</h2>
      </div>
      <div class="intro__body">
        <p class="lead" ${a(2)}>Es una <mark>cooperativa de crédito valenciana</mark>: una banca con valores que apoya a los vecinos y a los comercios del Cabañal desde su oficina de la calle de la Reina.</p>
        <ul class="facts" ${a(3)}>
          <li><span class="facts__ic">${icon.people}</span><b>Cooperativa</b><small>de crédito, con valores</small></li>
          <li><span class="facts__ic">${icon.pin}</span><b>Calle de la Reina, 75</b><small>El Cabañal, València</small></li>
          <li><span class="facts__ic">${icon.heart}</span><b>Banca de barrio</b><small>vecinos y comercios</small></li>
        </ul>
      </div>
      <div class="method" ${a(4)}>
        <p class="method__label">Cómo lo hemos analizado</p>
        <div class="method__flow">
          <button class="method__step" data-goto="4"><b>Porter</b><small>la competencia</small></button>
          <span class="method__plus">+</span>
          <button class="method__step" data-goto="10"><b>PESTEL</b><small>el entorno</small></button>
          <svg class="method__arrow" viewBox="0 0 80 24" aria-hidden="true"><path d="M2 12h70M62 4l10 8-10 8"/></svg>
          <button class="method__step method__step--end" data-goto="17"><b>DAFO</b><small>el diagnóstico</small></button>
        </div>
      </div>
    </div>`,
  },

  /* 4 · Porter intro */
  {
    id: 'porter',
    section: 'porter',
    title: 'Análisis de Porter',
    html: `
    <div class="frame chapter chapter--porter">
      <div class="chapter__text">
        <p class="chapter__num" ${a(0)}>02</p>
        <h2 class="s-title s-title--xl" ${a(1)}>Las 5 Fuerzas de&nbsp;Porter</h2>
        <p class="lead" ${a(2)}>Una herramienta para estudiar la <mark>competencia</mark> de un sector a partir de cinco fuerzas clave. Cuanto más fuertes son, más difícil es ganar clientes.</p>
        <p class="note" ${a(3)}>Toca una fuerza para verla en detalle.</p>
      </div>
      <div class="forces" ${a(2)}>
        <svg class="forces__lines" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="forces__ring" cx="50" cy="50" r="36"/>
          ${[0, 1, 2, 3, 4]
            .map((k) => {
              const ang = ((-90 + k * 72) * Math.PI) / 180;
              const x = (50 + 36 * Math.cos(ang)).toFixed(2);
              const y = (50 + 36 * Math.sin(ang)).toFixed(2);
              return `<line class="forces__ray" style="--i:${k}" x1="${x}" y1="${y}" x2="50" y2="50"/>`;
            })
            .join('')}
        </svg>
        <div class="forces__core"><img src="${media('logo-simbolo.png')}" alt="" /><span>Caixa Popular</span></div>
        ${forceNames
          .map((f, k) => {
            const ang = ((-90 + k * 72) * Math.PI) / 180;
            const x = (50 + 36 * Math.cos(ang)).toFixed(2);
            const y = (50 + 36 * Math.sin(ang)).toFixed(2);
            return `<button class="forces__node" style="left:${x}%;top:${y}%;--i:${k}" data-goto="${5 + k}"><b>${k + 1}</b><span>${f}</span></button>`;
          })
          .join('')}
      </div>
    </div>`,
  },

  /* 5 · Rivalidad */
  {
    id: 'rivalidad',
    section: 'porter',
    title: 'Rivalidad entre competidores',
    html: `
    <div class="frame force force--split">
      <div class="force__text">
        ${head('Fuerza 1 de 5 · Porter', 'Rivalidad entre competidores actuales')}
        <p ${a(2)}>A pocos metros de la oficina hay grandes bancos nacionales: <b>CaixaBank</b> (en la misma calle), <b>BBVA</b>, <b>Banco Santander</b> y <b>Banco Sabadell</b>. Todos ofrecen productos muy parecidos.</p>
        <p ${a(3)}>Caixa Popular se diferencia por su <mark>trato cercano</mark>, sus raíces valencianas y, sobre todo, porque <mark>abre por las tardes</mark>.</p>
        ${meter(5, 'Alta', 4)}
      </div>
      <div class="force__visual">
        <div class="street" ${a(3)}>
          <p class="street__name">${icon.pin} Calle de la Reina y alrededores</p>
          <div class="street__road" aria-hidden="true"><span></span></div>
          <ul class="street__pins">
            <li style="--i:0">CaixaBank</li>
            <li style="--i:1">BBVA</li>
            <li class="is-us" style="--i:2">Caixa Popular<small>n.º 75</small></li>
            <li style="--i:3">Santander</li>
            <li style="--i:4">Sabadell</li>
          </ul>
        </div>
        <div class="hours" ${a(5)}>
          <p class="hours__title">${icon.clock} ¿Quién atiende por la tarde?</p>
          <div class="hours__axis" aria-hidden="true"><span>Mañana</span><span>Mediodía</span><span>Tarde</span></div>
          <div class="hours__row"><span class="hours__who">Grandes bancos</span><span class="hours__track"><i class="hours__bar hours__bar--them"></i></span><span class="hours__end">cierran al mediodía</span></div>
          <div class="hours__row is-us"><span class="hours__who">Caixa Popular</span><span class="hours__track"><i class="hours__bar hours__bar--us"></i></span><span class="hours__end">hasta las 17:00</span></div>
        </div>
      </div>
    </div>`,
  },

  /* 6 · Nuevos entrantes */
  {
    id: 'entrantes',
    section: 'porter',
    title: 'Amenaza de nuevos entrantes',
    html: `
    ${corner('bl')}
    <div class="frame force force--stack">
      ${head('Fuerza 2 de 5 · Porter', 'Amenaza de nuevos entrantes')}
      <div class="versus">
        <article class="versus__card" ${a(2)}>
          <div class="versus__art">${wall}</div>
          <p class="versus__verdict versus__verdict--low">Muy difícil</p>
          <h3>Nuevas oficinas en el barrio</h3>
          <p>Abrir un banco con oficinas físicas cuesta <b>millones</b> y exige permisos muy estrictos del <b>Banco de España</b>.</p>
        </article>
        <span class="versus__vs" ${a(3)}>pero</span>
        <article class="versus__card versus__card--hot" ${a(4)}>
          <div class="versus__art versus__art--apps" aria-hidden="true">
            <span class="app" style="--i:0">Revolut</span>
            <span class="app" style="--i:1">N26</span>
            <span class="app" style="--i:2">ING</span>
          </div>
          <p class="versus__verdict versus__verdict--high">Amenaza real</p>
          <h3>Neobancos 100&nbsp;% digitales</h3>
          <p>Atraen con facilidad a los <b>vecinos más jóvenes</b> y a los <b>nuevos residentes extranjeros</b> del Cabañal, sin tener ni una oficina en la calle.</p>
        </article>
      </div>
      ${meter(3, 'Media', 5)}
    </div>`,
  },

  /* 7 · Sustitutivos */
  {
    id: 'sustitutivos',
    section: 'porter',
    title: 'Amenaza de productos sustitutivos',
    html: `
    <div class="frame force force--orbit">
      <div class="force__text">
        ${head('Fuerza 3 de 5 · Porter', 'Amenaza de productos sustitutivos')}
        <p ${a(2)}>Hay muchas alternativas tecnológicas que cubren servicios típicos de un banco <mark>sin tener que ir a una entidad financiera</mark>.</p>
        ${meter(4, 'Media-alta', 3)}
      </div>
      <div class="subs">
        <div class="subs__hub" ${a(2)} aria-hidden="true"><span>Servicios<br />de banco</span></div>
        <article class="subs__card" style="--i:0" ${a(3)}><span class="ic">${icon.pay}</span><h3>Pagos digitales</h3><p>PayPal, Apple Pay</p></article>
        <article class="subs__card" style="--i:1" ${a(4)}><span class="ic">${icon.bolt}</span><h3>Fintech</h3><p>Financiación rápida online</p></article>
        <article class="subs__card" style="--i:2" ${a(5)}><span class="ic">${icon.crowd}</span><h3>Crowdfunding</h3><p>Para los nuevos emprendedores del barrio</p></article>
        <article class="subs__card" style="--i:3" ${a(6)}><span class="ic">${icon.crypto}</span><h3>Criptomonedas</h3><p>Otra forma de ahorrar e invertir</p></article>
      </div>
    </div>`,
  },

  /* 8 · Clientes */
  {
    id: 'clientes',
    section: 'porter',
    title: 'Poder de negociación de los clientes',
    html: `
    ${corner('tr')}
    <div class="frame force force--clients">
      ${head('Fuerza 4 de 5 · Porter', 'Poder de negociación de los clientes')}
      <div class="clients">
        <div class="clients__switch" ${a(2)}>
          <p class="clients__q">Hoy, cambiar de banco es…</p>
          <ul class="ticks">
            <li style="--i:0">${icon.check}<span>Gratis</span></li>
            <li style="--i:1">${icon.check}<span>Rápido</span></li>
            <li style="--i:2">${icon.check}<span>Sencillo</span></li>
          </ul>
          ${meter(5, 'Alta', 3)}
        </div>
        <div class="clients__who">
          <p class="lead" ${a(3)}>Por eso los vecinos y los pequeños comercios del Cabañal tienen <mark>mucho poder</mark> a la hora de negociar.</p>
          <article class="persona" ${a(4)}>
            <span class="ic">${icon.home}</span>
            <div><h3>Particulares</h3><p>Exigen cuentas <b>sin comisiones</b>.</p></div>
          </article>
          <article class="persona" ${a(5)}>
            <span class="ic">${icon.shop}</span>
            <div><h3>Comercios</h3><p>Comparan tarifas de <b>datáfonos (TPV)</b> y de financiación antes de elegir banco.</p></div>
          </article>
        </div>
      </div>
    </div>`,
  },

  /* 9 · Proveedores */
  {
    id: 'proveedores',
    section: 'porter',
    title: 'Poder de negociación de los proveedores',
    html: `
    <div class="frame force force--suppliers">
      ${head('Fuerza 5 de 5 · Porter', 'Poder de negociación de los proveedores')}
      <p class="lead" ${a(2)}>En la banca, los proveedores son quienes aportan <mark>el dinero</mark> y <mark>la tecnología</mark>.</p>
      <div class="supply">
        <article class="supply__col" ${a(3)}>
          <h3><span class="ic">${icon.euro}</span>El dinero</h3>
          <ul>
            <li>El <b>Banco Central Europeo (BCE)</b> fija el precio oficial del dinero.</li>
            <li>Los <b>ahorradores</b> piden rentabilidad por sus depósitos.</li>
          </ul>
        </article>
        <div class="supply__core" ${a(4)} aria-hidden="true">
          <img src="${media('logo-simbolo.png')}" alt="" />
          <svg viewBox="0 0 200 40"><path class="supply__flow" d="M4 20 H196"/></svg>
        </div>
        <article class="supply__col supply__col--tech" ${a(5)}>
          <h3><span class="ic">${icon.chip}</span>La tecnología</h3>
          <p class="supply__items"><span>Cajeros</span><span>Ciberseguridad</span><span>Banca móvil</span></p>
          <p>Como parte del <b>Grupo Caja Rural</b>, Caixa Popular comparte recursos informáticos y gana fuerza para negociar con proveedores externos.</p>
        </article>
      </div>
      ${meter(3, 'Media', 6)}
    </div>`,
  },

  /* 10 · PESTEL intro */
  {
    id: 'pestel',
    section: 'pestel',
    title: 'Análisis PESTEL',
    html: `
    ${corner('br')}
    <div class="frame chapter chapter--pestel">
      <div class="wheel" ${a(1)}>
        <svg class="wheel__ring" viewBox="0 0 100 100" aria-hidden="true">
          ${pestel
            .map((_, i) => {
              const r = 40;
              const c = 2 * Math.PI * r;
              const seg = c / 6;
              return `<circle class="wheel__seg" style="--i:${i}" cx="50" cy="50" r="${r}" stroke-dasharray="${(seg - 2.2).toFixed(2)} ${(c - seg + 2.2).toFixed(2)}" stroke-dashoffset="${(-i * seg + c / 4 - 1.1).toFixed(2)}"/>`;
            })
            .join('')}
        </svg>
        <div class="wheel__core"><b>Entorno</b><span>del Cabañal</span></div>
        ${pestel
          .map(([l, w], i) => {
            const ang = ((-60 + i * 60) * Math.PI) / 180;
            const x = (50 + 40 * Math.cos(ang)).toFixed(2);
            const y = (50 + 40 * Math.sin(ang)).toFixed(2);
            return `<button class="wheel__key" style="left:${x}%;top:${y}%;--i:${i}" data-goto="${11 + i}"><b>${l}</b><span>${w}</span></button>`;
          })
          .join('')}
      </div>
      <div class="chapter__text">
        <p class="chapter__num" ${a(0)}>03</p>
        <h2 class="s-title s-title--xl" ${a(1)}>Análisis PESTEL</h2>
        <p class="lead" ${a(2)}>Estudiamos los <mark>factores externos</mark> que rodean a Caixa Popular en el Cabañal. La entidad no puede controlarlos, pero condicionan su día a día.</p>
        <p class="note" ${a(3)}>Político · Económico · Social · Tecnológico · Ecológico · Legal</p>
      </div>
    </div>`,
  },

  /* 11 · Político */
  {
    id: 'politico',
    section: 'pestel',
    title: 'Factor político',
    html: `
    <div class="frame factor factor--politico">
      <div class="factor__side">
        <p class="factor__letter" ${a(0)} aria-hidden="true">P</p>
        ${head('PESTEL · 1 de 6', 'Factor político', 0)}
        <div class="factor__art" ${a(2)}>${shield}</div>
      </div>
      <ol class="layers">
        <li class="layer" ${a(2)}>
          <span class="layer__scope">Europa y España</span>
          <div><h3>Mucha supervisión ${tag('risk')}</h3><p>El Banco de España y el BCE vigilan de cerca al sector. Sus normas de solvencia y transparencia suponen <b>costes de control</b> importantes.</p></div>
        </li>
        <li class="layer" ${a(3)}>
          <span class="layer__scope">Impuestos</span>
          <div><h3>Impuesto a la banca ${tag('op')}</h3><p>Este impuesto extraordinario afecta sobre todo a los <b>grandes bancos</b>, así que entidades pequeñas como Caixa Popular quedan en buena posición.</p></div>
        </li>
        <li class="layer" ${a(4)}>
          <span class="layer__scope">El barrio</span>
          <div><h3>Plan Cabanyal ${tag('op')}</h3><p>Las ayudas del Ayuntamiento de València para rehabilitar casas animan a los vecinos a pedir <b>préstamos</b> para la parte de la reforma que no cubre la subvención.</p></div>
        </li>
      </ol>
    </div>`,
  },

  /* 12 · Económico */
  {
    id: 'economico',
    section: 'pestel',
    title: 'Factor económico',
    html: `
    ${corner('tl')}
    <div class="frame factor factor--economico">
      <div class="factor__head">
        ${head('PESTEL · 2 de 6', 'Factor económico')}
        <p class="factor__letter factor__letter--inline" aria-hidden="true">E</p>
      </div>
      <div class="econ">
        <article class="econ__card" ${a(2)}>
          <p class="econ__scope">El contexto</p>
          <p>Los <b>tipos de interés del BCE</b> y el <b>coste de la vida</b> en Valencia marcan cuánto pueden ahorrar las familias y cuántas hipotecas y préstamos se piden.</p>
        </article>
        <article class="econ__card econ__card--up" ${a(3)}>
          <p class="econ__scope">El barrio</p>
          <p>El Cabañal vive un gran momento económico y turístico: abren <b>comercios</b>, <b>bares y restaurantes</b>, y se rehabilitan <b>viviendas</b>.</p>
          <div class="growth" aria-hidden="true">
            ${[28, 40, 52, 66, 84].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="growth__line" d="M6 76 L28 64 L50 50 L72 36 L94 14"/></svg>
          </div>
        </article>
        <article class="econ__result" ${a(4)}>
          <div class="factor__art factor__art--sm">${piggy}</div>
          <div>
            <p class="econ__scope">${tag('op')}</p>
            <p>Más demanda de <b>financiación</b>, <b>cuentas profesionales</b> y <b>servicios de cobro (TPV)</b> por parte de emprendedores y pequeños negocios.</p>
          </div>
        </article>
      </div>
    </div>`,
  },

  /* 13 · Social */
  {
    id: 'social',
    section: 'pestel',
    title: 'Factor social',
    html: `
    <div class="frame factor factor--social">
      <div class="social__top">
        <div><p class="factor__letter" ${a(0)} aria-hidden="true">S</p>${head('PESTEL · 3 de 6', 'Factor social')}</div>
        <div class="factor__art factor__art--wide" ${a(2)}>${people}</div>
      </div>
      <p class="social__lede" ${a(2)}>Un barrio con <mark>dos realidades</mark> que marcan lo que se necesita de un banco.</p>
      <div class="duo">
        <article class="duo__side" ${a(3)}>
          <p class="duo__label">Vecinos de toda la vida</p>
          <p>Población mayor que no quiere quedarse fuera del sistema financiero. Pide <b>atención en persona</b>, cercanía y <b>horarios amplios</b>: justo donde destaca Caixa Popular, que abre por las tardes.</p>
        </article>
        <span class="duo__amp" ${a(4)} aria-hidden="true">&amp;</span>
        <article class="duo__side duo__side--b" ${a(5)}>
          <p class="duo__label">Nuevos vecinos jóvenes</p>
          <p>Llegan residentes jóvenes y hay un fuerte <b>orgullo de barrio</b>. Eso favorece a una cooperativa valenciana que apuesta por el comercio de proximidad, la igualdad y la cultura local.</p>
        </article>
      </div>
    </div>`,
  },

  /* 14 · Tecnológico */
  {
    id: 'tecnologico',
    section: 'pestel',
    title: 'Factor tecnológico',
    html: `
    ${corner('br')}
    <div class="frame factor factor--tecno">
      <div class="factor__art factor__art--phone" ${a(2)}>${phone}</div>
      <div class="tecno__text">
        <p class="factor__letter" ${a(0)} aria-hidden="true">T</p>
        ${head('PESTEL · 4 de 6', 'Factor tecnológico', 0)}
        <p ${a(2)}>La banca se digitaliza muy rápido: <b>banca móvil</b>, pagos inmediatos como <b>Bizum</b> y cada vez más <b>ciberseguridad</b>. Hay que innovar sin parar.</p>
        <p ${a(3)}>Gracias al Grupo Caja Rural y a su plataforma <b>Ruralvía</b>, Caixa Popular tiene herramientas digitales que compiten con los neobancos.</p>
        <div class="balance" ${a(4)}>
          <span class="balance__side">Tecnología</span>
          <span class="balance__beam" aria-hidden="true"><i></i></span>
          <span class="balance__side">Trato humano</span>
        </div>
        <p class="note" ${a(5)}>Su gran ventaja es el equilibrio: sin cerrar cajeros ni automatizarlo todo, y con cobros modernos (TPV) para los comercios.</p>
      </div>
    </div>`,
  },

  /* 15 · Ecológico */
  {
    id: 'ecologico',
    section: 'pestel',
    title: 'Factor ecológico',
    html: `
    <div class="frame factor factor--eco">
      <div class="eco__text">
        <p class="factor__letter" ${a(0)} aria-hidden="true">E</p>
        ${head('PESTEL · 5 de 6', 'Factor ecológico')}
        <p ${a(2)}>La transición ecológica de la Unión Europea y una mayor conciencia medioambiental en Valencia, sobre todo tras los <b>episodios climáticos extremos</b> en la región, están cambiando lo que piden los clientes.</p>
        <p ${a(3)}>Caixa Popular responde con <mark>productos verdes</mark> y <mark>fondos de inversión sostenibles</mark>, y refuerza su imagen de banca ética.</p>
      </div>
      <div class="eco__visual">
        <div class="factor__art" ${a(2)}>${leafHouse}</div>
        <div class="eco__ops" ${a(4)}>
          <p class="eco__ops-title">${tag('op')} en un barrio costero que se está renovando</p>
          <ul>
            <li>${icon.bolt}Reformas de eficiencia energética</li>
            <li>${icon.leaf}Placas solares</li>
            <li>${icon.home}Rehabilitación sostenible de casas y negocios</li>
          </ul>
        </div>
      </div>
    </div>`,
  },

  /* 16 · Legal */
  {
    id: 'legal',
    section: 'pestel',
    title: 'Factor legal',
    html: `
    ${corner('tl')}
    <div class="frame factor factor--legal">
      <p class="factor__letter" ${a(0)} aria-hidden="true">L</p>
      ${head('PESTEL · 6 de 6', 'Factor legal')}
      <div class="legal">
        <article class="legal__pan" ${a(2)}>
          <p class="legal__label">Normas muy estrictas ${tag('risk')}</p>
          <ul class="legal__list">
            <li>Protección al consumidor</li>
            <li>Privacidad de datos (RGPD)</li>
            <li>Prevención del blanqueo de capitales</li>
          </ul>
          <p class="legal__out">Más trabajo y más costes administrativos cada día.</p>
        </article>
        <div class="factor__art legal__art" ${a(3)}>${scales}</div>
        <article class="legal__pan legal__pan--b" ${a(4)}>
          <p class="legal__label">Ley de Cooperativas de la Comunitat Valenciana</p>
          <p>Obliga a dedicar parte de los beneficios a <b>fines sociales y educativos</b>. En el Cabañal se nota en el apoyo a:</p>
          <p class="legal__chips"><span>Asociaciones vecinales</span><span>Clubes deportivos</span><span>Proyectos culturales</span></p>
          <p class="legal__out">Resultado: más confianza de los clientes del barrio.</p>
        </article>
      </div>
    </div>`,
  },

  /* 17 · DAFO intro */
  {
    id: 'dafo-intro',
    section: 'dafo',
    title: 'Análisis DAFO',
    html: `
    <div class="frame chapter chapter--dafo">
      <div class="chapter__text">
        <p class="chapter__num" ${a(0)}>04</p>
        <h2 class="s-title s-title--xl" ${a(1)}>Análisis DAFO</h2>
        <p class="lead" ${a(2)}>Una herramienta de diagnóstico que resume la situación de Caixa Popular en el Cabañal. Cruza lo que depende de ella (<mark>lo interno</mark>) con lo que llega del entorno y del sector (<mark>lo externo</mark>).</p>
      </div>
      <div class="quad" ${a(2)} aria-hidden="true">
        <span class="quad__axis quad__axis--x">negativo <i></i> positivo</span>
        <span class="quad__axis quad__axis--y">externo <i></i> interno</span>
        <div class="quad__cell quad__cell--d" style="--i:0"><b>D</b><span>Debilidades</span></div>
        <div class="quad__cell quad__cell--f" style="--i:1"><b>F</b><span>Fortalezas</span></div>
        <div class="quad__cell quad__cell--a" style="--i:2"><b>A</b><span>Amenazas</span></div>
        <div class="quad__cell quad__cell--o" style="--i:3"><b>O</b><span>Oportunidades</span></div>
      </div>
    </div>`,
  },

  /* 18 · DAFO (foto + matriz) — tercera por el final */
  {
    id: 'dafo',
    section: 'dafo',
    title: 'DAFO',
    html: `
    <div class="frame dafo">
      <div class="dafo__photo-col">
        <h2 class="s-title" ${a(0)}>DAFO</h2>
        <figure class="dafo__photo" ${a(1)}>
          <img src="${media('dafo-entrevista.jpg')}" alt="Entrevista a una vecina en la calle, junto a la oficina y el cajero de Caixa Popular" width="1280" height="720" loading="lazy" decoding="async" />
          <figcaption>A pie de calle: preguntamos a los vecinos junto a la oficina de Caixa Popular.</figcaption>
        </figure>
      </div>
      <div class="dafo__matrix">
        <div class="swot">
          <article class="swot__q swot__q--d" ${a(2)}>
            <h3><b>D</b>Debilidades</h3>
            <ul>
              <li>Entidad pequeña frente a CaixaBank, BBVA, Santander o Sabadell</li>
              <li>Altos costes de control y de normativa</li>
              <li>Menos atractiva para los jóvenes que los neobancos</li>
            </ul>
          </article>
          <article class="swot__q swot__q--f" ${a(3)}>
            <h3><b>F</b>Fortalezas</h3>
            <ul>
              <li>Trato cercano y horario de tarde hasta las 17:00</li>
              <li>Raíces valencianas y valores cooperativos</li>
              <li>Tecnología del Grupo Caja Rural (Ruralvía)</li>
            </ul>
          </article>
          <article class="swot__q swot__q--a" ${a(4)}>
            <h3><b>A</b>Amenazas</h3>
            <ul>
              <li>Neobancos digitales: Revolut, N26, ING</li>
              <li>Pagos digitales, fintech y criptomonedas</li>
              <li>Cambiar de banco es gratis y rápido</li>
            </ul>
          </article>
          <article class="swot__q swot__q--o" ${a(5)}>
            <h3><b>O</b>Oportunidades</h3>
            <ul>
              <li>Un barrio que crece: comercios, hostelería, reformas</li>
              <li>Préstamos ligados al Plan Cabanyal</li>
              <li>Financiación verde: placas solares y eficiencia</li>
            </ul>
          </article>
        </div>
        <p class="dafo__source" ${a(6)}>Matriz elaborada a partir de nuestro análisis de Porter y PESTEL.</p>
      </div>
    </div>`,
  },

  /* 19 · Conclusión + reflexión */
  {
    id: 'conclusion',
    section: 'cierre',
    title: 'Conclusión',
    html: `
    ${corner('tr')}
    <div class="frame concl">
      <div class="concl__main">
        <p class="kicker" ${a(0)}>05 · Conclusión</p>
        <h2 class="s-title s-title--xl" ${a(1)}>Crecer sin perder la cercanía</h2>
        <p class="lead" ${a(2)}>Caixa Popular tiene grandes oportunidades de crecer si sigue adaptándose a lo que necesitan sus clientes, sin perder sus <mark>valores cooperativos</mark> ni la <mark>atención personal</mark> que la diferencia de otros bancos.</p>
        <div class="equation" ${a(3)}>
          <span class="equation__term">Innovación y tecnología</span>
          <span class="equation__op">+</span>
          <span class="equation__term">Trato cercano y compromiso con el barrio</span>
          <span class="equation__op">=</span>
          <span class="equation__term equation__term--result">Su mayor ventaja</span>
        </div>
      </div>
      <aside class="reflect" ${a(4)}>
        <p class="reflect__label">Lo que hemos aprendido</p>
        <p>Al empezar pensábamos que todos los bancos eran más o menos iguales. Al salir a la calle y hablar con los vecinos vimos que no: un horario de tarde o un trato cercano pesan mucho.</p>
        <p>También aprendimos a usar Porter, PESTEL y DAFO para ordenar las ideas, a buscar información fiable y a repartirnos el trabajo entre los dos. Y nos quedamos con una idea: conocer bien tu barrio puede valer tanto como ser grande.</p>
        <p class="reflect__sign">— Julia y Tim</p>
      </aside>
    </div>`,
  },

  /* 20 · Gracias + vídeo */
  {
    id: 'gracias',
    section: 'cierre',
    title: 'Gracias por vuestra atención',
    html: `
    ${corner('bl')}${corner('tr')}
    <div class="frame finale">
      <div class="finale__text">
        <div class="finale__art" ${a(0)}>${bank('ill-bank--small')}</div>
        <h2 class="s-title s-title--xl finale__title" ${a(1)}>Gracias por vuestra atención</h2>
        <p class="lead" ${a(2)}>Y para terminar, lo que nos contaron los vecinos.</p>
        <p class="pill" ${a(3)}>Julia y Tim</p>
      </div>
      <figure class="player" ${a(2)}>
        <div class="player__frame">
          <video class="player__video" src="${media('video.mp4')}" poster="${media('video-poster.jpg')}" preload="metadata" playsinline width="1024" height="576"></video>
          <button class="player__start" aria-label="Reproducir el vídeo">
            <span class="player__ring">${icon.play}</span>
            <span class="player__label">Ver el vídeo <small>3:26</small></span>
          </button>
        </div>
        <figcaption>Entrevistas a pie de calle frente a la oficina de Caixa Popular.</figcaption>
      </figure>
    </div>`,
  },
];
