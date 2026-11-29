(() => {
  'use strict';

  /* =========================================================
     1. Animación clásica de generación de chunks de Minecraft
     ========================================================= */
  const chunkCanvas = document.getElementById('mc-chunks');
  const ctx = chunkCanvas.getContext('2d');
  const loaderScreen = document.getElementById('loader-screen');
  const welcomeScreen = document.getElementById('world-welcome');
  const progressFill = document.getElementById('mc-progress-fill');
  const progressBar = document.getElementById('mc-progressbar');
  const percentEl = document.getElementById('mc-percent');
  const statusEl = document.getElementById('mc-status');
  const dotsEl = document.getElementById('mc-dots');
  const replayBtn = document.getElementById('replay-loader');

  const GRID = 18; // 18x18 chunks (144px / 8px)
  const CELL = chunkCanvas.width / GRID;

  // Paleta de biomas Minecraft en armonía vintage apastelada
  const BIOME_PALETTE = [
    '#9bb88d', // pradera sage
    '#88a67b', // bosque suave
    '#b8cba6', // pasto claro
    '#e4c2c1', // cherry grove pastel
    '#d9a7a5', // flor cerezo
    '#9ec0c7', // río apastelado
    '#dfd0b2', // arena cálida
    '#c6b29a', // sendero vintage
    '#a38f86', // piedra suave
  ];

  const STATUS_STEPS = [
    { at: 0, text: 'Preparando recuerdos...' },
    { at: 20, text: 'Generando terreno pastel...' },
    { at: 45, text: 'Plantando rosas vintage...' },
    { at: 72, text: 'Construyendo nuestro mundo...' },
    { at: 94, text: 'Añadiendo los últimos pétalos...' },
    { at: 100, text: '¡Mundo listo!' },
  ];

  // Orden radial desde el centro hacia afuera (idéntico al chunk loader de Minecraft)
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

        // Elegir color coherente por región tipo bioma
        let color;
        if (ring >= 7.5) {
          color = '#f7efe6'; // borde claro exterior como en Minecraft
        } else if (ring >= 6.5) {
          color = '#9ec0c7'; // anillo de agua suave
        } else {
          // Ruido determinista suave para agrupar biomas de cerezo, pradera y arena
          const n = Math.sin(x * 0.72 + y * 0.43) + Math.cos(x * 0.35 - y * 0.81);
          if (n > 0.75) color = BIOME_PALETTE[3]; // cherry blossom
          else if (n > 0.35) color = BIOME_PALETTE[4];
          else if (n < -0.85) color = BIOME_PALETTE[5]; // agua
          else if (n < -0.45) color = BIOME_PALETTE[6]; // arena
          else color = BIOME_PALETTE[(x + y) % 3]; // verdes sage
        }

        cells.push({
          x,
          y,
          ring,
          sortKey: dist * 10 + (angle + Math.PI) * 0.5 + (Math.random() * 1.8),
          color,
        });
      }
    }
    cells.sort((a, b) => a.sortKey - b.sortKey);
    return cells;
  }

  let chunkOrder = buildChunkOrder();
  let animFrameId = null;
  let dotsTimerId = null;
  let transitionTimerId = null;

  function drawChunks(progressRatio) {
    ctx.fillStyle = '#e4d7ca';
    ctx.fillRect(0, 0, chunkCanvas.width, chunkCanvas.height);

    // Cuadrícula sutil base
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

      // Pequeño brillo pixelado en el borde superior izquierdo de cada chunk
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(c.x * CELL, c.y * CELL, CELL, 1);
      ctx.fillRect(c.x * CELL, c.y * CELL, 1, CELL);
    }

    // Punto central blanco característico de Minecraft
    if (activeCount > 0) {
      const mid = Math.floor(GRID / 2) * CELL - 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mid, mid, 4, 4);
    }
  }

  function startLoadingSequence() {
    cancelAnimationFrame(animFrameId);
    clearInterval(dotsTimerId);
    clearTimeout(transitionTimerId);

    chunkOrder = buildChunkOrder();
    loaderScreen.classList.add('is-active');
    loaderScreen.setAttribute('aria-hidden', 'false');
    welcomeScreen.classList.remove('is-active');
    welcomeScreen.setAttribute('aria-hidden', 'true');

    let dotStep = 1;
    dotsEl.textContent = '.';
    dotsTimerId = setInterval(() => {
      dotStep = (dotStep % 3) + 1;
      dotsEl.textContent = '.'.repeat(dotStep);
    }, 380);

    const DURATION_MS = 4600;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / DURATION_MS);
      // Curva con pequeños saltos orgánicos como la carga real de chunks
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
        transitionTimerId = setTimeout(() => {
          loaderScreen.classList.remove('is-active');
          loaderScreen.setAttribute('aria-hidden', 'true');
          welcomeScreen.classList.add('is-active');
          welcomeScreen.setAttribute('aria-hidden', 'false');
        }, 850);
      }
    }

    animFrameId = requestAnimationFrame(tick);
  }

  replayBtn.addEventListener('click', startLoadingSequence);
  startLoadingSequence();

  /* =========================================================
     2. Parallax suave en el jardín floral con el cursor
     ========================================================= */
  const parallaxLayers = document.querySelectorAll('.flower-parallax');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    window.addEventListener('pointermove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function updateParallax() {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || '0.02') * 550;
        layer.style.transform = `translate3d(${(-curX * depth).toFixed(2)}px, ${(-curY * depth).toFixed(2)}px, 0)`;
      });
      requestAnimationFrame(updateParallax);
    }
    requestAnimationFrame(updateParallax);
  }

  /* =========================================================
     3. Pétalos vintage y polvo dorado flotando suavemente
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

  const particles = [];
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
        // Forma orgánica de pétalo vintage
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

    requestAnimationFrame(animateParticles);
  }
  requestAnimationFrame(animateParticles);
})();
