/* ==========================================================================
   Hero Constellation Particles — Vanilla ES6 Module
   Subtle cyan/indigo node constellation with strict performance & a11y bounds:
   - Max 42 particles on desktop, max 18 on mobile (<= 768px)
   - Device pixel ratio capped at 2
   - Auto-pauses rAF on document.hidden or Hero leaving viewport
   - Static single frame under prefers-reduced-motion: reduce
   - Strict CSP compatible (pure Canvas 2D API, zero dynamic code or unsafe sinks)
   ========================================================================== */

const DESKTOP_MAX_PARTICLES = 42;
const MOBILE_MAX_PARTICLES = 18;
const MOBILE_BREAKPOINT = 768;

const PALETTES = Object.freeze({
  dark: Object.freeze({
    nodes: ['56, 189, 248', '103, 232, 249', '129, 140, 248'],
    linkRgb: '96, 165, 250',
    nodeAlphaMin: 0.24,
    nodeAlphaMax: 0.56,
    linkAlphaMax: 0.16,
  }),
  light: Object.freeze({
    nodes: ['3, 105, 161', '29, 78, 216', '67, 56, 202'],
    linkRgb: '29, 78, 216',
    nodeAlphaMin: 0.14,
    nodeAlphaMax: 0.3,
    linkAlphaMax: 0.1,
  }),
});

function createDeterministicSeed(index) {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function initHeroParticles(canvasId = 'hero-particles') {
  const canvas = document.getElementById(canvasId);
  if (!(canvas instanceof HTMLCanvasElement)) {
    return {
      setTheme() {},
      destroy() {},
    };
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      setTheme() {},
      destroy() {},
    };
  }

  const hostSection = canvas.closest('section') || canvas.parentElement || document.body;
  const reducedMotionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  let theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  let reducedMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  let isVisible = true;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let lastTimestamp = 0;
  let framesRendered = 0;
  let resizeTimer = null;

  function computeTargetCount(w, h) {
    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT || w <= MOBILE_BREAKPOINT;
    if (isMobile) {
      return Math.min(MOBILE_MAX_PARTICLES, Math.max(12, Math.round((w * h) / 24000)));
    }
    return Math.min(DESKTOP_MAX_PARTICLES, Math.max(28, Math.round((w * h) / 29000)));
  }

  function buildParticles(count) {
    const next = [];
    for (let i = 0; i < count; i += 1) {
      const s1 = createDeterministicSeed(i * 5 + 1);
      const s2 = createDeterministicSeed(i * 5 + 2);
      const s3 = createDeterministicSeed(i * 5 + 3);
      const s4 = createDeterministicSeed(i * 5 + 4);
      const s5 = createDeterministicSeed(i * 5 + 5);

      const angle = s3 * Math.PI * 2;
      const speed = 0.14 + s4 * 0.24;

      next.push({
        x: s1 * width,
        y: s2 * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.15 + s5 * 1.35,
        toneIndex: i % 3,
        alphaFactor: s4,
      });
    }
    return next;
  }

  function resizeCanvas() {
    const rect = hostSection.getBoundingClientRect();
    const nextWidth = Math.max(1, Math.round(rect.width));
    const nextHeight = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    width = nextWidth;
    height = nextHeight;
    dpr = nextDpr;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = computeTargetCount(width, height);
    particles = buildParticles(count);
    canvas.dataset.particleCount = String(particles.length);
  }

  function drawFrame(stepDelta) {
    const palette = PALETTES[theme] || PALETTES.dark;
    const isMobile = width <= MOBILE_BREAKPOINT;
    const maxDist = isMobile ? 96 : 138;
    const maxDistSq = maxDist * maxDist;

    ctx.clearRect(0, 0, width, height);

    if (stepDelta > 0) {
      for (const p of particles) {
        p.x += p.vx * stepDelta;
        p.y += p.vy * stepDelta;

        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;

        if (p.y < -12) p.y = height + 12;
        else if (p.y > height + 12) p.y = -12;
      }
    }

    ctx.lineWidth = 0.85;
    for (let i = 0; i < particles.length; i += 1) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j += 1) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const proximity = 1 - Math.sqrt(distSq) / maxDist;
          const alpha = (proximity * palette.linkAlphaMax).toFixed(3);
          ctx.strokeStyle = `rgba(${palette.linkRgb}, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const p of particles) {
      const alpha = (
        palette.nodeAlphaMin +
        p.alphaFactor * (palette.nodeAlphaMax - palette.nodeAlphaMin)
      ).toFixed(3);
      const rgb = palette.nodes[p.toneIndex] || palette.nodes[0];
      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    framesRendered += 1;
    canvas.dataset.framesRendered = String(framesRendered);
  }

  function stopLoop(nextState) {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = 0;
    canvas.dataset.particlesState = nextState;
  }

  function tick(timestamp) {
    if (document.hidden || !isVisible || reducedMotion) {
      stopLoop(reducedMotion ? 'reduced-static' : 'paused');
      return;
    }

    const elapsedMs = lastTimestamp ? Math.min(50, Math.max(0, timestamp - lastTimestamp)) : 16.67;
    lastTimestamp = timestamp;
    const stepDelta = elapsedMs / 16.67;

    drawFrame(stepDelta);
    rafId = window.requestAnimationFrame(tick);
  }

  function syncPlayback() {
    if (reducedMotion) {
      stopLoop('reduced-static');
      drawFrame(0);
      return;
    }

    if (document.hidden || !isVisible) {
      stopLoop('paused');
      return;
    }

    if (rafId === null) {
      canvas.dataset.particlesState = 'running';
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function handleVisibilityChange() {
    syncPlayback();
  }

  function handleReducedMotionChange(event) {
    reducedMotion = Boolean(event.matches);
    syncPlayback();
  }

  function handleResize() {
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
    }
    resizeTimer = window.setTimeout(() => {
      resizeTimer = null;
      resizeCanvas();
      if (reducedMotion || document.hidden || !isVisible) {
        drawFrame(0);
      }
    }, 120);
  }

  let intersectionObserver = null;
  if (typeof IntersectionObserver === 'function') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          syncPlayback();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(hostSection);
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('resize', handleResize);
  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
  }

  resizeCanvas();
  syncPlayback();

  return {
    setTheme(nextTheme) {
      const normalized = nextTheme === 'light' ? 'light' : 'dark';
      if (normalized === theme) return;
      theme = normalized;
      if (reducedMotion || rafId === null) {
        drawFrame(0);
      }
    },
    destroy() {
      stopLoop('paused');
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
        resizeTimer = null;
      }
      if (intersectionObserver) {
        intersectionObserver.disconnect();
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      if (reducedMotionQuery && typeof reducedMotionQuery.removeEventListener === 'function') {
        reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      }
    },
  };
}
