(() => {
  'use strict';

  /* =========================================================
     1. Datos del álbum (nuestros 7 recuerdos + frases profundas)
     ========================================================= */
  const MEMORIES = [
    {
      src: 'assets/photos/photo-1.jpg',
      roman: 'I',
      chapter: 'Bajo la sombra tranquila',
      quote: '“No sabía que un lugar cualquiera pudiera sentirse como hogar, hasta que aprendí a mirarlo contigo al lado.”',
      pos: 'center 26%',
      tilt: '-2.2deg',
      tapeTilt: '-4deg',
    },
    {
      src: 'assets/photos/photo-2.jpg',
      roman: 'II',
      chapter: 'Donde el mar nos sostiene',
      quote: '“Incluso en la inmensidad del agua y el cielo, mi lugar más seguro siempre será entre tus brazos.”',
      pos: 'center 36%',
      tilt: '1.8deg',
      tapeTilt: '3deg',
    },
    {
      src: 'assets/photos/photo-3.jpg',
      roman: 'III',
      chapter: 'Luz de sal y verano',
      quote: '“Guardo tus risas bajo el sol como quien guarda un tesoro que el tiempo no podrá borrar.”',
      pos: 'center 22%',
      tilt: '-1.5deg',
      tapeTilt: '-2deg',
    },
    {
      src: 'assets/photos/photo-4.jpg',
      roman: 'IV',
      chapter: 'Entre silencios y páginas',
      quote: '“El amor verdadero también vive en la calma: en el silencio compartido donde basta tu mano para aquietar el mundo.”',
      pos: 'center 52%',
      tilt: '2.4deg',
      tapeTilt: '5deg',
    },
    {
      src: 'assets/photos/photo-5.jpg',
      roman: 'V',
      chapter: 'Veinte primaveras y un deseo',
      quote: '“De todos los deseos frente a las velas, el único que quiero seguir cumpliendo cada año eres tú.”',
      pos: 'center 24%',
      tilt: '-2.0deg',
      tapeTilt: '-5deg',
    },
    {
      src: 'assets/photos/photo-6.jpg',
      roman: 'VI',
      chapter: 'Miradas sobre la ciudad',
      quote: '“Cuando nos miramos así, la ciudad entera se apaga y solo queda la certeza de haberte encontrado.”',
      pos: 'center 10%',
      tilt: '1.6deg',
      tapeTilt: '2deg',
    },
    {
      src: 'assets/photos/photo-7.jpg',
      roman: 'VII',
      chapter: 'Promesa nocturna',
      quote: '“Que pasen las noches, los caminos y los años, pero que nunca nos falte este abrazo bajo cualquier luz.”',
      pos: 'center 32%',
      tilt: '-1.8deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'assets/photos/photo-8.jpg',
      roman: 'VIII',
      chapter: 'A contraluz del horizonte',
      quote: '“Aunque el cielo cambie de color y el viento sople fuerte, frente a ti siempre encuentro calma.”',
      pos: 'center 40%',
      tilt: '1.9deg',
      tapeTilt: '4deg',
    },
    {
      src: 'assets/photos/photo-9.jpg',
      roman: 'IX',
      chapter: 'Refugio en la noche',
      quote: '“No hace falta explicar nada cuando tus brazos se vuelven el único lugar donde quiero quedarme.”',
      pos: 'center 24%',
      tilt: '-2.1deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'assets/photos/photo-10.jpg',
      roman: 'X',
      chapter: 'Tu mano sobre las olas',
      quote: '“Mientras nuestras manos sigan entrelazadas, cualquier orilla oscura se vuelve hogar.”',
      pos: 'center 30%',
      tilt: '1.4deg',
      tapeTilt: '2deg',
    },
    {
      src: 'assets/photos/photo-11.jpg',
      roman: 'XI',
      chapter: 'Brisa junto al muelle',
      quote: '“De todas las luces reflejadas en el agua, ninguna brilla como tenerte tan cerca de mí.”',
      pos: 'center 30%',
      tilt: '-1.7deg',
      tapeTilt: '-4deg',
    },
    {
      src: 'assets/photos/photo-12.jpg',
      roman: 'XII',
      chapter: 'Flores y pequeños detalles',
      quote: '“Amo verte sonreír entre detalles sencillos, porque tu alegría convierte cualquier día en fiesta.”',
      pos: 'center 28%',
      tilt: '2.2deg',
      tapeTilt: '5deg',
    },
    {
      src: 'assets/photos/photo-13.jpg',
      roman: 'XIII',
      chapter: 'Ramo de cariño',
      quote: '“Si pudiera regalarte todas las flores del mundo, aun así no alcanzarían para agradecer lo que eres.”',
      pos: 'center 32%',
      tilt: '-1.5deg',
      tapeTilt: '-2deg',
    },
    {
      src: 'assets/photos/photo-14.jpg',
      roman: 'XIV',
      chapter: 'Entre pétalos dorados',
      quote: '“Las flores amarillas duran unos días, pero el amor con el que me miras se queda para siempre.”',
      pos: 'center 35%',
      tilt: '1.7deg',
      tapeTilt: '3deg',
    },
    {
      src: 'assets/photos/photo-15.jpg',
      roman: 'XV',
      chapter: 'Primavera en tus ojos',
      quote: '“Contigo aprendí que la primavera no es una estación del año, sino la forma en que iluminas mis días.”',
      pos: 'center 35%',
      tilt: '-2.3deg',
      tapeTilt: '-5deg',
    },
    {
      src: 'assets/photos/photo-16.jpg',
      roman: 'XVI',
      chapter: 'Nuestro reflejo',
      quote: '“Cuando nos miro en el espejo, veo la historia más bonita que la vida me permitió escribir.”',
      pos: 'center 50%',
      tilt: '2.0deg',
      tapeTilt: '4deg',
    },
    {
      src: 'assets/photos/photo-17.jpg',
      roman: 'XVII',
      chapter: 'Cerca de tu latido',
      quote: '“Hay abrazos que no solo rodean el cuerpo, sino que acomodan el alma entera en su sitio.”',
      pos: 'center 28%',
      tilt: '-1.6deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'assets/photos/photo-18.jpg',
      roman: 'XVIII',
      chapter: 'Complicidad sin filtros',
      quote: '“Me enamora la facilidad con la que podemos reír, jugar y ser nosotros mismos sin máscaras.”',
      pos: 'center 24%',
      tilt: '1.5deg',
      tapeTilt: '2deg',
    },
    {
      src: 'assets/photos/photo-19.jpg',
      roman: 'XIX',
      chapter: 'Noche entre árboles',
      quote: '“Cada paseo nocturno a tu lado se siente como una escena detenida solo para los dos.”',
      pos: 'center 24%',
      tilt: '-2.0deg',
      tapeTilt: '-4deg',
    },
    {
      src: 'assets/photos/photo-20.jpg',
      roman: 'XX',
      chapter: 'Pequeñas locuras juntos',
      quote: '“La felicidad verdadera también sabe a antojos compartidos y tonterías que solo entendemos tú y yo.”',
      pos: 'center 32%',
      tilt: '2.1deg',
      tapeTilt: '3deg',
    },
    {
      src: 'assets/photos/photo-21.jpg',
      roman: 'XXI',
      chapter: 'Nuestro propio mundo',
      quote: '“No importa qué tan ruidoso esté afuera; cuando nos acercamos así, el mundo entero nos pertenece.”',
      pos: 'center 24%',
      tilt: '-1.4deg',
      tapeTilt: '-2deg',
    },
    {
      src: 'assets/photos/photo-22.jpg',
      roman: 'XXII',
      chapter: 'Abrazo frente al mar',
      quote: '“Eres esa paz inesperada que llega sin avisar y hace que todo lo demás pierda prisa.”',
      pos: 'center 22%',
      tilt: '1.8deg',
      tapeTilt: '4deg',
    },
    {
      src: 'assets/photos/photo-23.jpg',
      roman: 'XXIII',
      chapter: 'Risas en la arena',
      quote: '“Quiero coleccionar contigo mil tardes así: llenas de sol, bromas y ganas de no irnos nunca.”',
      pos: 'center 18%',
      tilt: '-2.2deg',
      tapeTilt: '-5deg',
    },
    {
      src: 'assets/photos/photo-24.jpg',
      roman: 'XXIV',
      chapter: 'Tardes de sofá y calma',
      quote: '“No hay plan más perfecto que quedarnos en casa compartiendo juegos, risas y tu cabeza cerca de mí.”',
      pos: 'center 26%',
      tilt: '1.6deg',
      tapeTilt: '3deg',
    },
    {
      src: 'assets/photos/photo-25.jpg',
      roman: 'XXV',
      chapter: 'Mirador entre nubes',
      quote: '“Cada camino cuesta arriba vale la pena si al final la vista la comparto contigo.”',
      pos: 'center 24%',
      tilt: '-1.9deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'assets/photos/photo-26.jpg',
      roman: 'XXVI',
      chapter: 'Un beso robado',
      quote: '“A veces un solo beso en la mejilla dice todo lo que las palabras jamás alcanzarían a explicar.”',
      pos: 'center 22%',
      tilt: '2.3deg',
      tapeTilt: '5deg',
    },
    {
      src: 'assets/photos/photo-27.jpg',
      roman: 'XXVII',
      chapter: 'Antes de que empiece la función',
      quote: '“Ni la mejor película del mundo logra distraerme de las ganas de mirarte en la oscuridad.”',
      pos: 'center 28%',
      tilt: '-1.5deg',
      tapeTilt: '-2deg',
    },
    {
      src: 'assets/photos/photo-28.jpg',
      roman: 'XXVIII',
      chapter: 'Luz cálida en la sombra',
      quote: '“Incluso cuando todo alrededor se vuelve penumbra, tú sigues siendo mi punto más luminoso.”',
      pos: 'center 28%',
      tilt: '1.7deg',
      tapeTilt: '3deg',
    },
    {
      src: 'assets/photos/photo-29.jpg',
      roman: 'XXIX',
      chapter: 'Nuestra cita favorita',
      quote: '“No importa el lugar ni la hora: cualquier cita se vuelve inolvidable si terminamos así de juntos.”',
      pos: 'center 42%',
      tilt: '-2.0deg',
      tapeTilt: '-4deg',
    },
    {
      src: 'assets/photos/photo-30.jpg',
      roman: 'XXX',
      chapter: 'Caminando de la mano',
      quote: '“Me encanta esa magia tuya de convertir un día común y corriente en un recuerdo que atesoro.”',
      pos: 'center 22%',
      tilt: '1.5deg',
      tapeTilt: '2deg',
    },
    {
      src: 'assets/photos/photo-31.jpg',
      roman: 'XXXI',
      chapter: 'Sol de tarde en tu rostro',
      quote: '“Si me preguntaran cómo se ve la suerte, enseñaría cualquier fotografía donde estés a mi lado.”',
      pos: 'center 28%',
      tilt: '-1.8deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'assets/photos/photo-32.jpg',
      roman: 'XXXII',
      chapter: 'Hasta en nuestras bromas',
      quote: '“Prometo cuidarte en los días serios y hacerte reír a carcajadas en todos los demás.”',
      pos: 'center 25%',
      tilt: '2.0deg',
      tapeTilt: '4deg',
    },
  ];

  /* =========================================================
     2. Referencias de pantallas y control de etapas
     ========================================================= */
  const chunkCanvas = document.getElementById('mc-chunks');
  const ctx = chunkCanvas.getContext('2d');
  const loaderScreen = document.getElementById('loader-screen');
  const preludeScreen = document.getElementById('prelude-screen');
  const letterScreen = document.getElementById('letter-screen');
  const albumScreen = document.getElementById('album-screen');

  const progressFill = document.getElementById('mc-progress-fill');
  const progressBar = document.getElementById('mc-progressbar');
  const percentEl = document.getElementById('mc-percent');
  const statusEl = document.getElementById('mc-status');
  const dotsEl = document.getElementById('mc-dots');

  const preludeLine1 = document.getElementById('prelude-line-1');
  const preludeLine2 = document.getElementById('prelude-line-2');
  const openLetterBtn = document.getElementById('open-letter-btn');
  const enterAlbumBtn = document.getElementById('enter-album-btn');
  const readLetterBtn = document.getElementById('read-letter-btn');
  const replayBtn = document.getElementById('replay-loader');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let animFrameId = null;
  let dotsTimerId = null;
  let transitionTimerId = null;
  let typingTimers = [];

  function clearAllSequenceTimers() {
    cancelAnimationFrame(animFrameId);
    clearInterval(dotsTimerId);
    clearTimeout(transitionTimerId);
    typingTimers.forEach((id) => clearTimeout(id));
    typingTimers = [];
  }

  function setActiveScreen(screenName) {
    const map = {
      loader: loaderScreen,
      prelude: preludeScreen,
      letter: letterScreen,
      album: albumScreen,
    };
    Object.entries(map).forEach(([key, el]) => {
      const active = key === screenName;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-hidden', String(!active));
    });

    if (screenName === 'loader') {
      document.body.classList.add('is-loading');
    } else {
      document.body.classList.remove('is-loading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (typeof window.__retargetButterflies === 'function') {
      setTimeout(() => window.__retargetButterflies(), 260);
    }
  }

  /* =========================================================
     3. Animación clásica de generación de chunks de Minecraft
     ========================================================= */
  const GRID = 18;
  const CELL = chunkCanvas.width / GRID;

  const BIOME_PALETTE = [
    '#9bb88d',
    '#88a67b',
    '#b8cba6',
    '#e4c2c1',
    '#d9a7a5',
    '#9ec0c7',
    '#dfd0b2',
    '#c6b29a',
    '#a38f86',
  ];

  const STATUS_STEPS = [
    { at: 0, text: 'Preparando recuerdos...' },
    { at: 20, text: 'Generando terreno pastel...' },
    { at: 45, text: 'Plantando rosas vintage...' },
    { at: 72, text: 'Sellando nuestra carta...' },
    { at: 94, text: 'Añadiendo los últimos pétalos...' },
    { at: 100, text: '¡Mundo listo!' },
  ];

  function buildChunkOrder() {
    const center = (GRID - 1) / 2;
    const cells = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const dx = x - center;
        const dy = y - center;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const ring = Math.max(Math.abs(dx), Math.abs(dy));

        let color;
        if (ring >= 7.5) {
          color = '#f7efe6';
        } else if (ring >= 6.5) {
          color = '#9ec0c7';
        } else {
          const n = Math.sin(x * 0.72 + y * 0.43) + Math.cos(x * 0.35 - y * 0.81);
          if (n > 0.75) color = BIOME_PALETTE[3];
          else if (n > 0.35) color = BIOME_PALETTE[4];
          else if (n < -0.85) color = BIOME_PALETTE[5];
          else if (n < -0.45) color = BIOME_PALETTE[6];
          else color = BIOME_PALETTE[(x + y) % 3];
        }

        cells.push({
          x,
          y,
          sortKey: dist * 10 + (angle + Math.PI) * 0.5 + Math.random() * 1.8,
          color,
        });
      }
    }
    cells.sort((a, b) => a.sortKey - b.sortKey);
    return cells;
  }

  let chunkOrder = buildChunkOrder();

  function drawChunks(progressRatio) {
    ctx.fillStyle = '#e4d7ca';
    ctx.fillRect(0, 0, chunkCanvas.width, chunkCanvas.height);

    ctx.fillStyle = '#ddd0c2';
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if ((x + y) % 2 === 0) {
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    }

    const activeCount = Math.floor(progressRatio * chunkOrder.length);
    for (let i = 0; i < activeCount; i++) {
      const c = chunkOrder[i];
      ctx.fillStyle = c.color;
      ctx.fillRect(c.x * CELL, c.y * CELL, CELL, CELL);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(c.x * CELL, c.y * CELL, CELL, 1);
      ctx.fillRect(c.x * CELL, c.y * CELL, 1, CELL);
    }

    if (activeCount > 0) {
      const mid = Math.floor(GRID / 2) * CELL - 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mid, mid, 4, 4);
    }
  }

  /* =========================================================
     4. Secuencia: Carga -> Texto animado -> Carta -> Álbum
     ========================================================= */
  function typeText(el, fullText, charMs, onDone) {
    if (reducedMotion) {
      el.textContent = fullText;
      if (onDone) onDone();
      return;
    }
    el.textContent = '';
    el.classList.add('typing-caret');
    let i = 0;
    function step() {
      i += 1;
      el.textContent = fullText.slice(0, i);
      if (i < fullText.length) {
        typingTimers.push(setTimeout(step, charMs));
      } else {
        el.classList.remove('typing-caret');
        if (onDone) onDone();
      }
    }
    typingTimers.push(setTimeout(step, charMs));
  }

  function showPrelude() {
    clearAllSequenceTimers();
    preludeLine1.textContent = '';
    preludeLine2.textContent = '';
    preludeLine1.classList.remove('typing-caret');
    preludeLine2.classList.remove('typing-caret');
    openLetterBtn.classList.remove('is-ready');

    setActiveScreen('prelude');

    typeText(preludeLine1, 'Hola, mi amor.', 75, () => {
      typingTimers.push(setTimeout(() => {
        typeText(preludeLine2, 'Hoy tengo algo que decirte:', 52, () => {
          openLetterBtn.classList.add('is-ready');
          // Transición suave automática hacia la carta si no hace clic antes
          transitionTimerId = setTimeout(showLetter, 2500);
        });
      }, 450));
    });
  }

  function showLetter() {
    clearAllSequenceTimers();
    stopAutoplay();
    // Reiniciar animación de tinta de los párrafos
    letterScreen.classList.remove('is-active');
    void letterScreen.offsetWidth;
    setActiveScreen('letter');
  }

  function showAlbum() {
    clearAllSequenceTimers();
    setActiveScreen('album');
  }

  function startLoadingSequence() {
    clearAllSequenceTimers();
    stopAutoplay();

    chunkOrder = buildChunkOrder();
    setActiveScreen('loader');

    let dotStep = 1;
    dotsEl.textContent = '.';
    dotsTimerId = setInterval(() => {
      dotStep = (dotStep % 3) + 1;
      dotsEl.textContent = '.'.repeat(dotStep);
    }, 380);

    const DURATION_MS = 4400;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - raw, 1.45);
      const pct = Math.min(100, Math.round(eased * 100));

      drawChunks(eased);
      progressFill.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(pct));
      percentEl.textContent = `${pct}%`;

      for (let i = STATUS_STEPS.length - 1; i >= 0; i--) {
        if (pct >= STATUS_STEPS[i].at) {
          statusEl.textContent = STATUS_STEPS[i].text;
          break;
        }
      }

      if (raw < 1) {
        animFrameId = requestAnimationFrame(tick);
      } else {
        clearInterval(dotsTimerId);
        dotsEl.textContent = '...';
        transitionTimerId = setTimeout(showPrelude, 700);
      }
    }

    animFrameId = requestAnimationFrame(tick);
  }

  openLetterBtn.addEventListener('click', showLetter);
  enterAlbumBtn.addEventListener('click', showAlbum);
  readLetterBtn.addEventListener('click', showLetter);
  replayBtn.addEventListener('click', startLoadingSequence);

  /* =========================================================
     5. Álbum interactivo vintage (Libro + Mural + Lightbox)
     ========================================================= */
  const bookSpread = document.getElementById('book-spread');
  const bookPhotoBtn = document.getElementById('book-photo-btn');
  const bookPhotoImg = document.getElementById('book-photo-img');
  const bookPhotoCaption = document.getElementById('book-photo-caption');
  const bookPageNum = document.getElementById('book-page-num');
  const bookChapter = document.getElementById('book-chapter');
  const bookQuote = document.getElementById('book-quote');
  const prevPageBtn = document.getElementById('prev-page');
  const nextPageBtn = document.getElementById('next-page');
  const pageDotsEl = document.getElementById('page-dots');
  const autoplayBtn = document.getElementById('autoplay-btn');

  const tabBook = document.getElementById('tab-book');
  const tabGrid = document.getElementById('tab-grid');
  const bookView = document.getElementById('book-view');
  const gridView = document.getElementById('grid-view');
  const polaroidGrid = document.getElementById('polaroid-grid');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxChapter = document.getElementById('lightbox-chapter');
  const lightboxQuote = document.getElementById('lightbox-quote');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxClose = document.getElementById('lightbox-close');

  let currentIdx = 0;
  let lightboxIdx = 0;
  let autoplayTimer = null;

  function renderDots() {
    pageDotsEl.innerHTML = '';
    MEMORIES.forEach((m, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'page-dot' + (idx === currentIdx ? ' is-active' : '');
      dot.setAttribute('aria-label', `Ir al recuerdo ${idx + 1}: ${m.chapter}`);
      dot.addEventListener('click', () => {
        stopAutoplay();
        goToMemory(idx, idx > currentIdx ? 'next' : 'prev');
      });
      pageDotsEl.appendChild(dot);
    });
  }

  function renderBookPage(idx) {
    const m = MEMORIES[idx];
    const padNum = String(idx + 1).padStart(2, '0');
    const padTotal = String(MEMORIES.length).padStart(2, '0');

    bookPhotoImg.src = m.src;
    bookPhotoImg.alt = m.chapter;
    bookPhotoImg.style.objectPosition = m.pos;
    bookPhotoCaption.textContent = `${m.roman} · ${m.chapter}`;
    bookPageNum.textContent = `Recuerdo ${padNum} / ${padTotal}`;
    bookChapter.textContent = m.chapter;
    bookQuote.textContent = m.quote;

    const dots = pageDotsEl.querySelectorAll('.page-dot');
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  }

  function goToMemory(targetIdx, direction = 'next') {
    const nextIdx = (targetIdx + MEMORIES.length) % MEMORIES.length;
    if (nextIdx === currentIdx) return;

    bookSpread.classList.remove('is-turning-next', 'is-turning-prev');
    void bookSpread.offsetWidth;
    bookSpread.classList.add(direction === 'next' ? 'is-turning-next' : 'is-turning-prev');

    currentIdx = nextIdx;
    setTimeout(() => {
      renderBookPage(currentIdx);
      if (typeof window.__retargetWordButterflies === 'function') {
        setTimeout(() => window.__retargetWordButterflies(), 120);
      }
    }, 150);
  }

  function renderPolaroidGrid() {
    polaroidGrid.innerHTML = '';
    MEMORIES.forEach((m, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'grid-card';
      card.style.setProperty('--tilt', m.tilt);
      card.style.setProperty('--tape-tilt', m.tapeTilt);
      card.style.setProperty('--delay', `${idx * 90}ms`);
      card.setAttribute('aria-label', `Ver recuerdo ${idx + 1}: ${m.chapter}`);

      card.innerHTML = `
        <span class="grid-card-tape" aria-hidden="true"></span>
        <div class="grid-card-photo">
          <img src="${m.src}" alt="${m.chapter}" style="object-position: ${m.pos}" loading="lazy" />
        </div>
        <span class="grid-card-chapter">${m.roman} · ${m.chapter}</span>
        <p class="grid-card-quote">${m.quote}</p>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      polaroidGrid.appendChild(card);
    });
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    autoplayBtn.classList.remove('is-playing');
    autoplayBtn.setAttribute('aria-pressed', 'false');
    autoplayBtn.textContent = '▶ Paseo automático';
  }

  function toggleAutoplay() {
    if (autoplayTimer) {
      stopAutoplay();
      return;
    }
    autoplayBtn.classList.add('is-playing');
    autoplayBtn.setAttribute('aria-pressed', 'true');
    autoplayBtn.textContent = '❚❚ Pausar paseo';
    autoplayTimer = setInterval(() => {
      goToMemory(currentIdx + 1, 'next');
    }, 5200);
  }

  function openLightbox(idx) {
    stopAutoplay();
    lightboxIdx = (idx + MEMORIES.length) % MEMORIES.length;
    const m = MEMORIES[lightboxIdx];
    lightboxImg.src = m.src;
    lightboxImg.alt = m.chapter;
    lightboxChapter.textContent = `${m.roman} · ${m.chapter}`;
    lightboxQuote.textContent = m.quote;
    lightboxCounter.textContent = `${lightboxIdx + 1} / ${MEMORIES.length}`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  function switchView(mode) {
    const isBook = mode === 'book';
    tabBook.classList.toggle('is-active', isBook);
    tabGrid.classList.toggle('is-active', !isBook);
    tabBook.setAttribute('aria-selected', String(isBook));
    tabGrid.setAttribute('aria-selected', String(!isBook));

    bookView.hidden = !isBook;
    gridView.hidden = isBook;
    if (!isBook) {
      stopAutoplay();
      renderPolaroidGrid();
    }
    if (typeof window.__retargetButterflies === 'function') {
      setTimeout(() => window.__retargetButterflies(), 180);
    }
  }

  prevPageBtn.addEventListener('click', () => {
    stopAutoplay();
    goToMemory(currentIdx - 1, 'prev');
  });

  nextPageBtn.addEventListener('click', () => {
    stopAutoplay();
    goToMemory(currentIdx + 1, 'next');
  });

  autoplayBtn.addEventListener('click', toggleAutoplay);
  bookPhotoBtn.addEventListener('click', () => openLightbox(currentIdx));
  tabBook.addEventListener('click', () => switchView('book'));
  tabGrid.addEventListener('click', () => switchView('grid'));

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });
  lightboxPrev.addEventListener('click', () => openLightbox(lightboxIdx - 1));
  lightboxNext.addEventListener('click', () => openLightbox(lightboxIdx + 1));

  window.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lightboxIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxIdx + 1);
      return;
    }
    if (albumScreen.classList.contains('is-active') && !bookView.hidden) {
      if (e.key === 'ArrowLeft') {
        stopAutoplay();
        goToMemory(currentIdx - 1, 'prev');
      } else if (e.key === 'ArrowRight') {
        stopAutoplay();
        goToMemory(currentIdx + 1, 'next');
      }
    }
  });

  let touchStartX = null;
  bookSpread.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  bookSpread.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 45) {
      stopAutoplay();
      goToMemory(currentIdx + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
    }
  }, { passive: true });

  renderDots();
  renderBookPage(0);
  startLoadingSequence();

  /* =========================================================
     6. Parallax y física viva de follaje al tocar las flores
     ========================================================= */
  const parallaxLayers = document.querySelectorAll('.flower-parallax');
  const flowerSprings = Array.from(document.querySelectorAll('.flower-spring')).map((el) => ({
    el,
    item: el.querySelector('.flower-item'),
    x: 0,
    y: 0,
    rot: 0,
    vx: 0,
    vy: 0,
    vrot: 0,
  }));

  if (!reducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let lastPtrX = null;
    let lastPtrY = null;

    function disturbFoliage(px, py, strength = 1, dxHint = 0, dyHint = 0) {
      flowerSprings.forEach((f) => {
        const rect = f.item.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const pad = 65;
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const nearX = Math.max(rect.left - pad, Math.min(px, rect.right + pad));
        const nearY = Math.max(rect.top - pad, Math.min(py, rect.bottom + pad));
        const distToBox = Math.hypot(px - nearX, py - nearY);

        if (distToBox < 140) {
          const falloff = (1 - distToBox / 140) * strength;
          const awayX = cx - px;
          const awayY = cy - py;
          const len = Math.hypot(awayX, awayY) || 1;
          const pushX = (awayX / len) * 2.4 + dxHint * 0.14;
          const pushY = (awayY / len) * 1.8 + dyHint * 0.12;
          f.vx += pushX * falloff;
          f.vy += pushY * falloff;
          f.vrot += ((px < cx ? 1 : -1) * 1.9 + dxHint * 0.08) * falloff;
        }
      });
    }

    window.addEventListener('pointermove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;

      const dx = lastPtrX === null ? 0 : e.clientX - lastPtrX;
      const dy = lastPtrY === null ? 0 : e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      const speed = Math.hypot(dx, dy);
      if (speed > 2) {
        disturbFoliage(e.clientX, e.clientY, Math.min(1.4, speed / 22), dx, dy);
      }
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      disturbFoliage(e.clientX, e.clientY, 2.4, (Math.random() - 0.5) * 16, -8);
      spawnBurst(e.clientX, e.clientY, 'petal', 6);

      // Reacción viva de tarjetas y recuadros al tocarlos
      const card = e.target.closest('.mc-world-box, .prelude-card, .parchment-letter, .polaroid-frame, .grid-card, .mini-player');
      if (card && !card.classList.contains('grid-card')) {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width || 1);
        card.animate(
          [
            { transform: 'rotate(0deg) scale(1)' },
            { transform: `rotate(${(relX * 1.6).toFixed(2)}deg) scale(1.008)` },
            { transform: 'rotate(0deg) scale(1)' },
          ],
          { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    }, { passive: true });

    function updateLivingGarden() {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || '0.02') * 550;
        layer.style.transform = `translate3d(${(-curX * depth).toFixed(2)}px, ${(-curY * depth).toFixed(2)}px, 0)`;
      });

      // Resorte amortiguado del follaje (flores reaccionando como ramas reales)
      flowerSprings.forEach((f) => {
        const k = 0.065;
        const damp = 0.87;
        f.vx = (f.vx - f.x * k) * damp;
        f.vy = (f.vy - f.y * k) * damp;
        f.vrot = (f.vrot - f.rot * k) * damp;
        f.x += f.vx;
        f.y += f.vy;
        f.rot += f.vrot;
        if (Math.abs(f.x) > 0.02 || Math.abs(f.y) > 0.02 || Math.abs(f.rot) > 0.02) {
          f.el.style.transform = `translate3d(${f.x.toFixed(2)}px, ${f.y.toFixed(2)}px, 0) rotate(${f.rot.toFixed(2)}deg)`;
        }
      });

      requestAnimationFrame(updateLivingGarden);
    }
    requestAnimationFrame(updateLivingGarden);
  }

  /* =========================================================
     7. Pétalos vintage, polvo dorado y destellos al tocar
     ========================================================= */
  const petalsCanvas = document.getElementById('petals-canvas');
  const pCtx = petalsCanvas.getContext('2d');

  function resizePetals() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    petalsCanvas.width = Math.floor(window.innerWidth * dpr);
    petalsCanvas.height = Math.floor(window.innerHeight * dpr);
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizePetals();
  window.addEventListener('resize', resizePetals);

  const PETAL_COLORS = [
    'rgba(232, 180, 178, 0.65)',
    'rgba(241, 206, 198, 0.62)',
    'rgba(214, 152, 150, 0.52)',
    'rgba(248, 232, 220, 0.65)',
  ];

  const SPARKLE_COLORS = [
    'rgba(116, 208, 255, 0.9)',
    'rgba(176, 232, 255, 0.85)',
    'rgba(246, 218, 166, 0.85)',
  ];

  const particles = [];
  const transientParticles = [];
  const PETAL_COUNT = reducedMotion ? 10 : 28;
  const DUST_COUNT = reducedMotion ? 8 : 22;

  function makePetal(randomY = false) {
    return {
      kind: 'petal',
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : -20 - Math.random() * 60,
      size: 5 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.55,
      vx: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.35 + Math.random() * 0.55,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    };
  }

  function makeDust() {
    return {
      kind: 'dust',
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1 + Math.random() * 1.8,
      vy: -0.08 - Math.random() * 0.16,
      vx: (Math.random() - 0.5) * 0.14,
      alpha: 0.25 + Math.random() * 0.4,
      twinkle: Math.random() * Math.PI * 2,
    };
  }

  function spawnBurst(x, y, kind = 'petal', count = 6) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.6;
      const spd = kind === 'sparkle' ? 0.9 + Math.random() * 1.6 : 0.7 + Math.random() * 1.4;
      transientParticles.push({
        kind,
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (kind === 'petal' ? 0.5 : 0.2),
        size: kind === 'sparkle' ? 1.8 + Math.random() * 2.2 : 4 + Math.random() * 4.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.08,
        life: 1,
        decay: kind === 'sparkle' ? 0.025 + Math.random() * 0.015 : 0.014 + Math.random() * 0.01,
        color: kind === 'sparkle'
          ? SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      });
    }
  }

  for (let i = 0; i < PETAL_COUNT; i++) particles.push(makePetal(true));
  for (let i = 0; i < DUST_COUNT; i++) particles.push(makeDust());

  function animateParticles() {
    pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.kind === 'petal') {
        if (!reducedMotion) {
          p.swayPhase += 0.018;
          p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
          p.y += p.vy;
          p.angle += p.spin;
        }
        if (p.y > window.innerHeight + 30 || p.x < -40 || p.x > window.innerWidth + 40) {
          particles[i] = makePetal(false);
        }

        pCtx.save();
        pCtx.translate(p.x, p.y);
        pCtx.rotate(p.angle);
        pCtx.fillStyle = p.color;
        pCtx.beginPath();
        pCtx.moveTo(0, -p.size * 0.7);
        pCtx.bezierCurveTo(p.size * 0.85, -p.size * 0.3, p.size * 0.7, p.size * 0.8, 0, p.size * 0.9);
        pCtx.bezierCurveTo(-p.size * 0.7, p.size * 0.8, -p.size * 0.85, -p.size * 0.3, 0, -p.size * 0.7);
        pCtx.fill();
        pCtx.restore();
      } else {
        if (!reducedMotion) {
          p.twinkle += 0.025;
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) p.y = window.innerHeight + 10;
          if (p.x < -10) p.x = window.innerWidth + 10;
          if (p.x > window.innerWidth + 10) p.x = -10;
        }
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.twinkle));
        pCtx.fillStyle = `rgba(218, 186, 134, ${a.toFixed(2)})`;
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    for (let i = transientParticles.length - 1; i >= 0; i--) {
      const tp = transientParticles[i];
      tp.x += tp.vx;
      tp.y += tp.vy;
      tp.vy += tp.kind === 'petal' ? 0.025 : 0.008;
      tp.vx *= 0.985;
      tp.angle += tp.spin;
      tp.life -= tp.decay;
      if (tp.life <= 0) {
        transientParticles.splice(i, 1);
        continue;
      }

      pCtx.save();
      pCtx.globalAlpha = Math.max(0, tp.life);
      pCtx.translate(tp.x, tp.y);
      pCtx.rotate(tp.angle);
      pCtx.fillStyle = tp.color;
      if (tp.kind === 'sparkle') {
        pCtx.beginPath();
        pCtx.arc(0, 0, tp.size, 0, Math.PI * 2);
        pCtx.fill();
      } else {
        pCtx.beginPath();
        pCtx.moveTo(0, -tp.size * 0.7);
        pCtx.bezierCurveTo(tp.size * 0.85, -tp.size * 0.3, tp.size * 0.7, tp.size * 0.8, 0, tp.size * 0.9);
        pCtx.bezierCurveTo(-tp.size * 0.7, tp.size * 0.8, -tp.size * 0.85, -tp.size * 0.3, 0, -tp.size * 0.7);
        pCtx.fill();
      }
      pCtx.restore();
    }

    requestAnimationFrame(animateParticles);
  }
  requestAnimationFrame(animateParticles);

  /* =========================================================
     8. Mariposas vivas (Morpho principal + pequeñas en palabras)
     ========================================================= */
  const butterfliesLayer = document.getElementById('butterflies-layer');

  function isElVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.1) return false;
    const r = el.getBoundingClientRect();
    return r.width > 12 && r.height > 12 && r.bottom > 10 && r.top < window.innerHeight - 10;
  }

  function findBoxPerchCandidates() {
    const selectors = [
      '.mc-world-box',
      '.mc-chunk-frame',
      '.prelude-card',
      '.parchment-letter',
      '.polaroid-frame',
      '.book-spread',
      '.grid-card',
      '.mini-player',
    ];
    const boxes = [];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (isElVisible(el)) boxes.push(el);
      });
    });
    return boxes;
  }

  function pickBoxPerchPoint(prevEl) {
    const boxes = findBoxPerchCandidates();
    if (!boxes.length) {
      return {
        mode: 'fixed',
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * (0.25 + Math.random() * 0.4),
        perchAngle: (Math.random() - 0.5) * 32,
      };
    }
    const pool = boxes.length > 1 ? boxes.filter((b) => b !== prevEl) : boxes;
    const el = pool[Math.floor(Math.random() * pool.length)];
    // Posarse en bordes aleatorios del recuadro (arriba, esquina izq/der, o costado)
    const edge = Math.floor(Math.random() * 4);
    let nx = 0.5;
    let ny = 0;
    let perchAngle = -18;
    if (edge === 0) {
      nx = 0.12 + Math.random() * 0.76;
      ny = 0;
      perchAngle = -16 + Math.random() * 32;
    } else if (edge === 1) {
      nx = 0.02 + Math.random() * 0.1;
      ny = 0.08 + Math.random() * 0.5;
      perchAngle = -35 + Math.random() * 20;
    } else if (edge === 2) {
      nx = 0.88 + Math.random() * 0.1;
      ny = 0.08 + Math.random() * 0.5;
      perchAngle = 15 + Math.random() * 25;
    } else {
      nx = 0.15 + Math.random() * 0.7;
      ny = 1;
      perchAngle = -20 + Math.random() * 40;
    }

    const rect = el.getBoundingClientRect();
    const x = Math.max(36, Math.min(window.innerWidth - 36, rect.left + rect.width * nx));
    const y = Math.max(36, Math.min(window.innerHeight - 36, rect.top + rect.height * ny));
    return { mode: 'box', el, nx, ny, x, y, perchAngle };
  }

  function pickWordPerchPoint() {
    const textEls = Array.from(document.querySelectorAll(
      '.mc-title, .mc-status, .prelude-script, .prelude-sub, .letter-salutation, .letter-lead, .letter-para, .letter-declaration, .album-title, .album-intro, .chapter-title, .deep-quote, .grid-card-quote'
    )).filter((el) => isElVisible(el) && el.textContent.trim().length > 2);

    if (!textEls.length) {
      return {
        mode: 'fixed',
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * (0.2 + Math.random() * 0.5),
        perchAngle: (Math.random() - 0.5) * 28,
      };
    }

    for (let attempt = 0; attempt < 10; attempt++) {
      const el = textEls[Math.floor(Math.random() * textEls.length)];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        if (n.nodeValue && n.nodeValue.trim().length >= 3) nodes.push(n);
      }
      if (!nodes.length) continue;

      const textNode = nodes[Math.floor(Math.random() * nodes.length)];
      const txt = textNode.nodeValue;
      const matches = [...txt.matchAll(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]{3,}/g)];
      if (!matches.length) continue;

      const m = matches[Math.floor(Math.random() * matches.length)];
      const start = m.index;
      const end = start + m[0].length;
      const range = document.createRange();
      range.setStart(textNode, start);
      range.setEnd(textNode, end);
      const rect = range.getBoundingClientRect();
      if (rect.width > 8 && rect.top > 28 && rect.bottom < window.innerHeight - 28) {
        return {
          mode: 'word',
          textNode,
          start,
          end,
          x: rect.left + rect.width * (0.25 + Math.random() * 0.5),
          y: rect.top - 5,
          perchAngle: -24 + Math.random() * 48,
        };
      }
    }

    const fallbackEl = textEls[Math.floor(Math.random() * textEls.length)];
    const r = fallbackEl.getBoundingClientRect();
    return {
      mode: 'box',
      el: fallbackEl,
      nx: 0.25 + Math.random() * 0.5,
      ny: 0.1,
      x: r.left + r.width * 0.5,
      y: Math.max(30, r.top),
      perchAngle: -15 + Math.random() * 30,
    };
  }

  function resolveAnchorXY(anchor) {
    if (!anchor) return null;
    if (anchor.mode === 'box' && anchor.el && isElVisible(anchor.el)) {
      const r = anchor.el.getBoundingClientRect();
      return {
        x: Math.max(24, Math.min(window.innerWidth - 24, r.left + r.width * anchor.nx)),
        y: Math.max(24, Math.min(window.innerHeight - 24, r.top + r.height * anchor.ny)),
      };
    }
    if (anchor.mode === 'word' && anchor.textNode && anchor.textNode.isConnected) {
      const parentEl = anchor.textNode.parentElement;
      if (isElVisible(parentEl)) {
        const range = document.createRange();
        range.setStart(anchor.textNode, anchor.start);
        range.setEnd(anchor.textNode, anchor.end);
        const r = range.getBoundingClientRect();
        if (r.width > 4 && r.top > 12 && r.bottom < window.innerHeight - 12) {
          return { x: r.left + r.width * 0.5, y: r.top - 5 };
        }
      }
    }
    return null;
  }

  function createButterfly({ kind, variantClass = '', startX, startY }) {
    const el = document.createElement('div');
    el.className = `butterfly-entity ${kind === 'hero' ? 'butterfly-hero' : `butterfly-small ${variantClass}`} is-flying`;
    el.innerHTML = `
      <div class="butterfly-body-rot">
        <div class="butterfly-wing">
          <img src="assets/butterflies/morpho-blue.png" alt="" draggable="false" />
        </div>
      </div>
    `;
    el.style.setProperty('--breathe-dur', `${(3.2 + Math.random() * 2.5).toFixed(2)}s`);
    el.style.setProperty('--breathe-delay', `${(-Math.random() * 3).toFixed(2)}s`);
    butterfliesLayer.appendChild(el);

    const rotEl = el.querySelector('.butterfly-body-rot');
    const b = {
      kind,
      el,
      rotEl,
      x: startX,
      y: startY,
      angle: -20,
      state: 'flying', // 'flying' | 'perched'
      anchor: null,
      flightStart: 0,
      flightDur: 2200,
      p0: { x: startX, y: startY },
      p1: { x: startX + 100, y: startY - 120 },
      p2: { x: startX + 200, y: startY + 60 },
      targetAnchor: null,
      perchedAt: 0,
      dwellMs: 4500 + Math.random() * 5500,
      lastStartleAt: 0,
    };

    function startle(e) {
      if (e) e.stopPropagation();
      const now = performance.now();
      if (now - b.lastStartleAt < 380) return;
      b.lastStartleAt = now;
      spawnBurst(b.x, b.y, 'sparkle', kind === 'hero' ? 10 : 5);
      flyToNewSpot(true);
    }

    el.addEventListener('pointerdown', startle);
    el.addEventListener('pointerenter', () => {
      if (b.state === 'perched' && performance.now() - b.perchedAt > 650) {
        startle();
      }
    });

    function flyToNewSpot(fastStartle = false) {
      const prevEl = b.anchor ? b.anchor.el : null;
      const targetAnchor = kind === 'hero' ? pickBoxPerchPoint(prevEl) : pickWordPerchPoint();
      b.targetAnchor = targetAnchor;
      b.p0 = { x: b.x, y: b.y };

      const dx = targetAnchor.x - b.x;
      const dy = targetAnchor.y - b.y;
      const dist = Math.hypot(dx, dy);
      const spread = Math.max(80, Math.min(240, dist * 0.55));
      const perpX = -dy / (dist || 1);
      const perpY = dx / (dist || 1);
      const side = Math.random() < 0.5 ? 1 : -1;

      b.p1 = {
        x: b.x + dx * 0.32 + perpX * spread * side + (Math.random() - 0.5) * 60,
        y: b.y + dy * 0.32 + perpY * spread * side - 65 - Math.random() * 60,
      };
      b.p2 = {
        x: b.x + dx * 0.72 - perpX * spread * 0.45 * side,
        y: b.y + dy * 0.72 - perpY * spread * 0.45 * side - 35,
      };

      b.flightDur = fastStartle
        ? 1350 + Math.min(1100, dist * 1.4)
        : 1850 + Math.min(1400, dist * 1.8);
      b.flightStart = performance.now();
      b.state = 'flying';
      b.el.classList.add('is-flying');
      b.el.classList.remove('is-perched');
    }

    b.flyToNewSpot = flyToNewSpot;
    flyToNewSpot(false);
    return b;
  }

  const butterflies = [];
  if (!reducedMotion) {
    butterflies.push(createButterfly({
      kind: 'hero',
      startX: window.innerWidth * 0.15,
      startY: window.innerHeight * 0.2,
    }));

    const smallVariants = ['', 'variant-lilac', 'variant-aqua'];
    smallVariants.forEach((v, i) => {
      const b = createButterfly({
        kind: 'small',
        variantClass: v,
        startX: window.innerWidth * (0.2 + i * 0.25),
        startY: window.innerHeight * (0.15 + i * 0.2),
      });
      b.dwellMs = 5000 + i * 1800 + Math.random() * 4000;
      butterflies.push(b);
    });

    window.__retargetButterflies = () => {
      butterflies.forEach((b, i) => {
        setTimeout(() => b.flyToNewSpot(false), i * 180);
      });
    };

    window.__retargetWordButterflies = () => {
      butterflies.filter((b) => b.kind === 'small').forEach((b, i) => {
        setTimeout(() => b.flyToNewSpot(false), i * 160);
      });
    };

    function cubicBezier(t, p0, p1, p2, p3) {
      const u = 1 - t;
      return {
        x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
        y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
      };
    }

    function updateButterflies(now) {
      butterflies.forEach((b) => {
        if (b.state === 'flying') {
          const liveTarget = resolveAnchorXY(b.targetAnchor);
          const p3 = liveTarget || { x: b.targetAnchor.x, y: b.targetAnchor.y };
          const rawT = Math.min(1, (now - b.flightStart) / b.flightDur);
          const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

          const pos = cubicBezier(t, b.p0, b.p1, b.p2, p3);
          const flutter = Math.sin(rawT * Math.PI * 10) * 6 * (1 - rawT * 0.6);
          const nextX = pos.x;
          const nextY = pos.y + flutter;

          const vx = nextX - b.x;
          const vy = nextY - b.y;
          if (Math.hypot(vx, vy) > 0.35) {
            const targetAngle = (Math.atan2(vy, vx) * 180) / Math.PI + 38;
            const diff = ((targetAngle - b.angle + 540) % 360) - 180;
            b.angle += diff * 0.16;
          }

          b.x = nextX;
          b.y = nextY;

          if (rawT >= 1) {
            b.state = 'perched';
            b.anchor = b.targetAnchor;
            b.perchedAt = now;
            b.dwellMs = (b.kind === 'hero' ? 6000 : 5500) + Math.random() * 6500;
            b.angle = b.anchor.perchAngle || -15;
            b.el.classList.remove('is-flying');
            b.el.classList.add('is-perched');
          }
        } else {
          const resolved = resolveAnchorXY(b.anchor);
          if (resolved) {
            b.x += (resolved.x - b.x) * 0.25;
            b.y += (resolved.y - b.y) * 0.25;
          } else {
            // Si la palabra o recuadro salió de pantalla al hacer scroll, vuela a uno visible
            b.flyToNewSpot(false);
          }

          if (now - b.perchedAt > b.dwellMs) {
            b.flyToNewSpot(false);
          }
        }

        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        b.rotEl.style.transform = `rotate(${b.angle.toFixed(1)}deg)`;
      });

      requestAnimationFrame(updateButterflies);
    }
    requestAnimationFrame(updateButterflies);
  }

  /* =========================================================
     9. Mini reproductor vintage desplegable (inicio inmediato)
     ========================================================= */
  const TRACKS = [
    { title: 'Compass', artist: 'The Neighbourhood', src: 'assets/music/compass.opus', cover: 'assets/music/covers/compass.jpg' },
    { title: 'Cry Baby', artist: 'The Neighbourhood', src: 'assets/music/cry-baby.m4a', cover: 'assets/music/covers/cry-baby.jpg' },
    { title: 'Lilith', artist: 'Saint Avangeline', src: 'assets/music/lilith.opus', cover: 'assets/music/covers/lilith.jpg' },
    { title: 'NIGHTS LIKE THIS', artist: 'The Kid LAROI', src: 'assets/music/nights-like-this.opus', cover: 'assets/music/covers/nights-like-this.jpg' },
    { title: 'Reflections', artist: 'The Neighbourhood', src: 'assets/music/reflections.opus', cover: 'assets/music/covers/reflections.jpg' },
    { title: 'Sweater Weather', artist: 'The Neighbourhood', src: 'assets/music/sweater-weather.opus', cover: 'assets/music/covers/sweater-weather.jpg' },
  ];

  const miniPlayer = document.getElementById('mini-player');
  const mpUnlockHint = document.getElementById('mp-unlock-hint');
  const mpPanel = document.getElementById('mp-panel');
  const mpToggleExpand = document.getElementById('mp-toggle-expand');
  const mpInfoExpand = document.getElementById('mp-info-expand');
  const mpExpandArrow = document.getElementById('mp-expand-arrow');
  const mpMiniCover = document.getElementById('mp-mini-cover');
  const mpVinylCover = document.getElementById('mp-vinyl-cover');
  const mpFullCover = document.getElementById('mp-full-cover');
  const mpMiniTitle = document.getElementById('mp-mini-title');
  const mpMiniArtist = document.getElementById('mp-mini-artist');
  const mpTitle = document.getElementById('mp-title');
  const mpArtist = document.getElementById('mp-artist');
  const mpMiniPlay = document.getElementById('mp-mini-play');
  const mpPlay = document.getElementById('mp-play');
  const mpPrev = document.getElementById('mp-prev');
  const mpNext = document.getElementById('mp-next');
  const mpMute = document.getElementById('mp-mute');
  const mpSeek = document.getElementById('mp-seek');
  const mpTimeCur = document.getElementById('mp-time-cur');
  const mpTimeDur = document.getElementById('mp-time-dur');
  const mpPlaylist = document.getElementById('mp-playlist');
  const bgAudio = document.getElementById('bg-audio');

  let trackIdx = 0;
  let userPaused = false;
  let unlockListenersActive = false;
  bgAudio.volume = 0.65;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function renderPlaylist() {
    mpPlaylist.innerHTML = '';
    TRACKS.forEach((t, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mp-track-item' + (idx === trackIdx ? ' is-current' : '');
      btn.innerHTML = `
        <img class="mp-track-thumb" src="${t.cover}" alt="" loading="lazy" />
        <span class="mp-track-info">
          <span class="mp-track-name">${t.title}</span>
          <span class="mp-track-artist">${t.artist}</span>
        </span>
        <span class="mp-track-state" aria-hidden="true">${idx === trackIdx ? '♪' : ''}</span>
      `;
      btn.addEventListener('click', () => loadTrack(idx, true));
      li.appendChild(btn);
      mpPlaylist.appendChild(li);
    });
  }

  function loadTrack(idx, autoPlay = false) {
    trackIdx = (idx + TRACKS.length) % TRACKS.length;
    const t = TRACKS[trackIdx];
    bgAudio.src = t.src;
    mpMiniCover.src = t.cover;
    mpVinylCover.src = t.cover;
    mpFullCover.src = t.cover;
    mpMiniTitle.textContent = t.title;
    mpMiniArtist.textContent = t.artist;
    mpTitle.textContent = t.title;
    mpArtist.textContent = t.artist;
    mpSeek.value = '0';
    mpTimeCur.textContent = '0:00';
    mpTimeDur.textContent = '0:00';
    renderPlaylist();

    if (autoPlay) {
      playAudio();
    }
  }

  function updatePlayUI(playing) {
    miniPlayer.classList.toggle('is-playing', playing);
    const icon = playing ? '❚❚' : '▶';
    mpMiniPlay.textContent = icon;
    mpPlay.textContent = icon;
    if (playing) {
      mpUnlockHint.hidden = true;
    }
  }

  function removeUnlockListeners() {
    if (!unlockListenersActive) return;
    unlockListenersActive = false;
    window.removeEventListener('pointerdown', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
    window.removeEventListener('touchstart', onFirstGesture, true);
  }

  function onFirstGesture(e) {
    // Si tocó directamente el botón de pausa mientras ya sonaba, no interferir
    if (e && e.target && (e.target.closest('#mp-mini-play') || e.target.closest('#mp-play'))) {
      removeUnlockListeners();
      return;
    }
    if (!userPaused && bgAudio.paused) {
      playAudio();
    }
    removeUnlockListeners();
  }

  function registerGestureUnlock() {
    if (unlockListenersActive) return;
    unlockListenersActive = true;
    window.addEventListener('pointerdown', onFirstGesture, true);
    window.addEventListener('keydown', onFirstGesture, true);
    window.addEventListener('touchstart', onFirstGesture, true);
  }

  function playAudio() {
    userPaused = false;
    bgAudio.play().then(() => {
      updatePlayUI(true);
      removeUnlockListeners();
    }).catch(() => {
      updatePlayUI(false);
      mpUnlockHint.hidden = false;
      registerGestureUnlock();
    });
  }

  function pauseAudio() {
    userPaused = true;
    bgAudio.pause();
    updatePlayUI(false);
    mpUnlockHint.hidden = true;
    removeUnlockListeners();
  }

  function togglePlay() {
    if (bgAudio.paused) {
      playAudio();
    } else {
      pauseAudio();
    }
  }

  function setExpanded(expanded) {
    miniPlayer.classList.toggle('is-expanded', expanded);
    mpPanel.setAttribute('aria-hidden', String(!expanded));
    [mpToggleExpand, mpInfoExpand, mpExpandArrow].forEach((el) => {
      el.setAttribute('aria-expanded', String(expanded));
    });
  }

  function toggleExpanded() {
    setExpanded(!miniPlayer.classList.contains('is-expanded'));
  }

  [mpToggleExpand, mpInfoExpand, mpExpandArrow].forEach((el) => {
    el.addEventListener('click', toggleExpanded);
  });

  mpMiniPlay.addEventListener('click', togglePlay);
  mpPlay.addEventListener('click', togglePlay);
  mpPrev.addEventListener('click', () => loadTrack(trackIdx - 1, true));
  mpNext.addEventListener('click', () => loadTrack(trackIdx + 1, true));

  mpMute.addEventListener('click', () => {
    bgAudio.muted = !bgAudio.muted;
    mpMute.textContent = bgAudio.muted ? '🔇' : '🔊';
  });

  mpSeek.addEventListener('input', () => {
    if (Number.isFinite(bgAudio.duration) && bgAudio.duration > 0) {
      bgAudio.currentTime = (Number(mpSeek.value) / 100) * bgAudio.duration;
    }
  });

  bgAudio.addEventListener('timeupdate', () => {
    if (Number.isFinite(bgAudio.duration) && bgAudio.duration > 0) {
      mpSeek.value = String((bgAudio.currentTime / bgAudio.duration) * 100);
      mpTimeCur.textContent = formatTime(bgAudio.currentTime);
      mpTimeDur.textContent = formatTime(bgAudio.duration);
    }
  });

  bgAudio.addEventListener('loadedmetadata', () => {
    mpTimeDur.textContent = formatTime(bgAudio.duration);
  });

  bgAudio.addEventListener('ended', () => {
    loadTrack(trackIdx + 1, true);
  });

  // Cargar e intentar reproducir inmediatamente al entrar
  loadTrack(0, true);
})();
