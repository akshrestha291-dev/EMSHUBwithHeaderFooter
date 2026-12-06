/**
 * INNOVAX SOLUTIONS — DYNAMIC MOTION, POINTER INTERACTIONS & SCROLL OBSERVERS
 * Handles scroll reveal, number counters, interactive staircase lifecycle,
 * cursor-reactive spotlight glow, subtle 3D card tilt, and click ripples.
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initCounters();
  initStairFlows();
  initPointerSpotlight();
  initClickRipple();
});

/* --- 1. Pointer Spotlight & Subtle Magnetic Lift on Interactive Cards --- */
function initPointerSpotlight() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (prefersReducedMotion || isTouch) return;

  const cards = document.querySelectorAll(
    '.card, .ems-gateway-card, .ems-feature-card, .plan-card, .setup-card, .industry-card, .advantage-card'
  );

  cards.forEach(card => {
    card.classList.add('has-spotlight');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  });
}

/* --- 2. Tactile Click Ripple on Buttons & Interactive Pills --- */
function initClickRipple() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  document.addEventListener('click', (e) => {
    const target = e.target.closest('.btn, .plan-btn, .cta-btn, .filter-pill, .role-tab-btn, .industry-pill');
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'click-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}

/* --- 3. "How It Works" Staircase Lifecycle (Animated Path + Interactive Step Inspector) --- */
function initStairFlows() {
  const flows = document.querySelectorAll('[data-stair-flow]');
  if (!flows.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = window.matchMedia('(min-width: 900px)');

  flows.forEach((flow, flowIndex) => {
    const svg = flow.querySelector('.stair-flow-path');
    const steps = Array.from(flow.querySelectorAll('.stair-step'));
    const inspectorTitle = document.getElementById('stair-inspector-title');
    const inspectorText = document.getElementById('stair-inspector-text');
    const inspectorBadge = document.getElementById('stair-inspector-badge');
    const maskId = `stair-mask-${flowIndex}`;

    let line = null;
    let reveal = null;
    let totalLength = 0;
    let arrivals = [];
    let progress = 0;
    let started = false;
    let finished = false;

    // Allow users to hover or click any step to inspect its unique advantage
    function activateStep(step, idx) {
      steps.forEach(s => s.classList.remove('is-active'));
      step.classList.add('is-active');

      if (inspectorTitle && inspectorText && inspectorBadge) {
        const title = step.querySelector('.stair-step-title')?.textContent || `Stage ${idx + 1}`;
        const edge = step.getAttribute('data-advantage') || step.querySelector('.stair-step-text')?.textContent || '';
        inspectorBadge.textContent = `Stage ${idx + 1} of ${steps.length}`;
        inspectorTitle.textContent = title;
        inspectorText.textContent = edge;
      }
    }

    steps.forEach((step, idx) => {
      step.addEventListener('mouseenter', () => activateStep(step, idx));
      step.addEventListener('click', () => activateStep(step, idx));
    });

    if (steps[0]) activateStep(steps[0], 0);

    function layoutRect(el) {
      const list = el.offsetParent;
      const top = el.offsetTop + list.offsetTop;
      return { left: el.offsetLeft + list.offsetLeft, top, bottom: top + el.offsetHeight };
    }

    // Build orthogonal staircase path connecting the 5 columns
    function buildPoints() {
      const box = { width: flow.offsetWidth };
      const rects = steps.map(layoutRect);
      const rows = [[0], [1], [2, 3], [4, 5], [6, 7], [8]];
      const rowBottom = r => Math.max(...rows[r].map(i => rects[i].bottom));
      const rowTop = r => Math.min(...rows[r].map(i => rects[i].top));
      const ledgeY = k => (rowBottom(k) + rowTop(k + 1)) / 2;
      const dropX = [1, 3, 5, 7].map(i => rects[i].left);

      const points = [[0, ledgeY(0)]];
      dropX.forEach((x, k) => {
        points.push([x, ledgeY(k)]);
        points.push([x, ledgeY(k + 1)]);
      });
      points.push([box.width, ledgeY(4)]);
      return points;
    }

    function roundedPath(points, radius) {
      let d = `M ${points[0][0]} ${points[0][1]}`;
      for (let i = 1; i < points.length - 1; i++) {
        const [px, py] = points[i - 1];
        const [x, y] = points[i];
        const [nx, ny] = points[i + 1];
        const inLen = Math.hypot(x - px, y - py);
        const outLen = Math.hypot(nx - x, ny - y);
        const r = Math.min(radius, inLen / 2, outLen / 2);
        const ax = x - ((x - px) / inLen) * r;
        const ay = y - ((y - py) / inLen) * r;
        const bx = x + ((nx - x) / outLen) * r;
        const by = y + ((ny - y) / outLen) * r;
        d += ` L ${ax} ${ay} Q ${x} ${y} ${bx} ${by}`;
      }
      const last = points[points.length - 1];
      return `${d} L ${last[0]} ${last[1]}`;
    }

    function computeArrivals() {
      const samples = [];
      for (let len = 0; len <= totalLength; len += 4) {
        const pt = line.getPointAtLength(len);
        samples.push([len, pt.x, pt.y]);
      }
      return steps.map(step => {
        const r = layoutRect(step);
        const ax = r.left;
        const ay = (r.top + r.bottom) / 2;
        let best = samples[0];
        let bestDist = Infinity;
        samples.forEach(s => {
          const dist = Math.hypot(s[1] - ax, s[2] - ay);
          if (dist < bestDist) {
            bestDist = dist;
            best = s;
          }
        });
        return best[0];
      });
    }

    function draw() {
      if (!desktop.matches) {
        svg.innerHTML = '';
        line = null;
        return;
      }
      const d = roundedPath(buildPoints(), 22);
      svg.innerHTML = `
        <defs>
          <mask id="${maskId}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${flow.offsetWidth + 40}" height="${flow.offsetHeight + 40}">
            <path class="stair-reveal" d="${d}" fill="none" stroke="#fff" stroke-width="8" />
          </mask>
        </defs>
        <path class="stair-line" d="${d}" mask="url(#${maskId})" />`;
      line = svg.querySelector('.stair-line');
      reveal = svg.querySelector('.stair-reveal');
      totalLength = line.getTotalLength();
      reveal.style.strokeDasharray = `${totalLength}`;
      arrivals = computeArrivals();
      setProgress(finished ? totalLength : progress);
    }

    function setProgress(len) {
      progress = len;
      if (reveal) reveal.style.strokeDashoffset = `${totalLength - len}`;
    }

    function showAll() {
      finished = true;
      steps.forEach(step => step.classList.add('is-shown'));
      setProgress(totalLength);
    }

    function play() {
      if (started) return;
      started = true;

      if (!line) {
        steps.forEach((step, i) => setTimeout(() => step.classList.add('is-shown'), i * 220));
        setTimeout(() => { finished = true; }, steps.length * 220);
        return;
      }

      const speed = totalLength / 3200;
      let last = null;
      steps[0].classList.add('is-shown');

      const frame = now => {
        if (last === null) last = now;
        const next = Math.min(totalLength, progress + (now - last) * speed);
        last = now;
        setProgress(next);
        steps.forEach((step, i) => {
          if (next >= arrivals[i] - 6) step.classList.add('is-shown');
        });
        if (next < totalLength) {
          requestAnimationFrame(frame);
        } else {
          showAll();
        }
      };
      requestAnimationFrame(frame);
    }

    draw();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(draw, 150);
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    flow.classList.add('stair-ready');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          play();
          obs.disconnect();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(flow);
  });
}

/* --- 4. Scroll Reveal Observer --- */
function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('.fade-up, .fade-in, .timeline-node');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* --- 5. Animated Number Counters --- */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countUp = (counter) => {
    const target = parseInt(counter.getAttribute('data-counter'), 10);
    const suffix = counter.getAttribute('data-counter-suffix') || '';
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      counter.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease-out cubic for snappy finish
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      counter.textContent = val.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(countUp);
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}
