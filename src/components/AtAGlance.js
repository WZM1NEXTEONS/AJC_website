/**
 * At A Glance Component - AJC Jewel Manufacturers Limited
 *
 * Manufacturing credibility carousel — auto-rotates through 4 verified proof points.
 *
 * Desktop:  All 4 metrics visible in the compact horizontal strip.
 *           Active item is at full opacity; inactive items are dimmed.
 *           Rotates every ~4.5 s with a smooth opacity transition.
 *
 * Mobile:   Single proof point shown at a time with pagination dot-pips.
 *           Swipe / touch and dot-pip clicks to navigate.
 *           Auto-play resumes after interaction.
 *
 * Interaction:
 *   - Auto-play pauses on mouseenter / focusin, resumes on leave / focusout.
 *   - Respects prefers-reduced-motion: static display, no auto-rotation.
 *
 * Content (verified, no legal identifiers, no unsupported claims):
 *   1. 15,000 sq ft  — Manufacturing Facility
 *   2. ~100          — Skilled Employees
 *   3. In-house      — CAD & R&D
 *   4. Multi-stage   — Quality Inspection
 */

export function renderAtAGlance() {
  const points = [
    { metric: "15,000 sq ft", label: "Manufacturing Facility" },
    { metric: "~100",         label: "Skilled Employees"       },
    { metric: "In-house",     label: "CAD & R&D"               },
    { metric: "Multi-stage",  label: "Quality Inspection"       }
  ];

  return `
    <section class="section-at-a-glance" id="ajc-glance-section" aria-label="AJC at a Glance">
      <div class="container">
        <div class="at-a-glance-bar" id="ajc-glance-bar">

          <div class="at-a-glance-tag">
            <span class="glance-dot"></span>
            <span class="glance-eyebrow">AJC AT A GLANCE</span>
          </div>

          <div class="at-a-glance-metrics"
               id="ajc-glance-metrics"
               role="list"
               aria-live="polite"
               aria-atomic="false">
            ${points.map((pt, i) => `
              <div class="glance-metric-item${i === 0 ? ' active' : ''}"
                   role="listitem"
                   data-glance-index="${i}">
                <div class="glance-value">${pt.metric}</div>
                <div class="glance-label">${pt.label}</div>
              </div>
              ${i < points.length - 1 ? '<div class="glance-separator" aria-hidden="true"></div>' : ''}
            `).join('')}
          </div>

          <!-- Pagination dot-pips: hidden on desktop, shown on mobile -->
          <div class="glance-carousel-dots" id="ajc-glance-dots" aria-hidden="true">
            ${points.map((_, i) => `
              <button class="glance-dot-pip${i === 0 ? ' active' : ''}"
                      data-dot-index="${i}"
                      tabindex="-1"
                      aria-label="Proof point ${i + 1}"></button>
            `).join('')}
          </div>

        </div>
      </div>
    </section>
  `;
}

/**
 * setupAtAGlanceCarousel
 * Call once after renderAtAGlance() is in the DOM.
 * No-op on prefers-reduced-motion.
 */
export function setupAtAGlanceCarousel() {
  const INTERVAL_MS = 4500;

  const bar      = document.getElementById('ajc-glance-bar');
  const metricsEl = document.getElementById('ajc-glance-metrics');
  const dotsEl   = document.getElementById('ajc-glance-dots');

  if (!metricsEl) return;

  const items   = Array.from(metricsEl.querySelectorAll('.glance-metric-item'));
  const dotPips = dotsEl ? Array.from(dotsEl.querySelectorAll('.glance-dot-pip')) : [];
  const total   = items.length;
  let current   = 0;
  let timer     = null;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(idx) {
    items[current].classList.remove('active');
    if (dotPips[current]) dotPips[current].classList.remove('active');
    current = ((idx % total) + total) % total;
    items[current].classList.add('active');
    if (dotPips[current]) dotPips[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function start() {
    if (prefersReduced || timer) return;
    timer = setInterval(next, INTERVAL_MS);
  }

  function pause() {
    clearInterval(timer);
    timer = null;
  }

  function resume() { start(); }

  // Pause on hover / keyboard focus
  bar?.addEventListener('mouseenter', pause);
  bar?.addEventListener('mouseleave', resume);
  bar?.addEventListener('focusin',   pause);
  bar?.addEventListener('focusout',  resume);

  // Dot-pip click navigation
  dotPips.forEach((pip, i) => {
    pip.addEventListener('click', () => {
      pause();
      goTo(i);
      // resume after a brief delay so the user can see the selected item
      setTimeout(resume, INTERVAL_MS);
    });
  });

  // Touch / swipe support
  let touchStartX = 0;
  let touchStartY = 0;

  metricsEl.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    pause();
  }, { passive: true });

  metricsEl.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    const dy = touchStartY - e.changedTouches[0].clientY;
    // Only register horizontal swipes
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 36) {
      goTo(dx > 0 ? current + 1 : current - 1);
    }
    setTimeout(resume, INTERVAL_MS);
  }, { passive: true });

  start();
}
