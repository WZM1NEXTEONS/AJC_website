/**
 * At A Glance Component - AJC Jewel Manufacturers Limited
 *
 * Manufacturing Credibility Strip:
 * - Desktop/Tablet: Continuous, seamless horizontal marquee loop.
 * - Mobile (<= 640px): Compact single-proof-point carousel with indicators.
 * - Entire strip links to #/manufacturing (Manufacturing Overview).
 *
 * 4 Approved Proof Points:
 *   1. 15,000 sq ft  — Manufacturing Facility
 *   2. ~100          — Skilled Employees
 *   3. In-house      — CAD & Design Capabilities
 *   4. Multi-stage   — Quality Inspection
 */

export function renderAtAGlance() {
  const points = [
    { metric: "15,000 sq ft", label: "Manufacturing Facility" },
    { metric: "~100",         label: "Skilled Employees"       },
    { metric: "In-house",     label: "CAD & Design Capabilities" },
    { metric: "Multi-stage",  label: "Quality Inspection"       }
  ];

  // Helper to render one proof-point sequence
  const renderSequence = () => `
    <div class="glance-sequence-segment">
      <div class="glance-tag-item">
        <span class="glance-dot" aria-hidden="true"></span>
        <span class="glance-eyebrow">AJC AT A GLANCE</span>
      </div>
      <span class="glance-separator-dot" aria-hidden="true">&middot;</span>

      ${points.map(pt => `
        <div class="glance-marquee-item">
          <span class="glance-item-value">${pt.metric}</span>
          <span class="glance-item-label">${pt.label}</span>
        </div>
        <span class="glance-separator-dot" aria-hidden="true">&middot;</span>
      `).join('')}
    </div>
  `;

  return `
    <section class="section-at-a-glance" id="ajc-glance-section" aria-label="AJC Manufacturing Credibility and Capabilities">
      <a href="#/manufacturing"
         class="at-a-glance-link"
         id="ajc-glance-link"
         aria-label="AJC at a Glance: 15,000 sq ft manufacturing facility, ~100 skilled employees, in-house CAD and design capabilities, multi-stage quality inspection. Click to view Manufacturing Overview.">

        <!-- DESKTOP / TABLET CONTINUOUS MARQUEE -->
        <div class="glance-marquee-container" id="ajc-glance-marquee">
          <div class="glance-marquee-track" id="ajc-glance-track">
            <!-- Block A (Accessible to screen readers) -->
            <div class="glance-sequence-block" role="list">
              ${renderSequence()}
              ${renderSequence()}
            </div>
            <!-- Block B (Identical duplicate for seamless 0 to -50% loop, hidden from screen readers) -->
            <div class="glance-sequence-block" aria-hidden="true">
              ${renderSequence()}
              ${renderSequence()}
            </div>
          </div>
        </div>

        <!-- MOBILE COMPACT SINGLE-ITEM CAROUSEL (≤ 640px) -->
        <div class="glance-mobile-carousel" id="ajc-glance-mobile">
          <div class="glance-mobile-top">
            <span class="glance-dot" aria-hidden="true"></span>
            <span class="glance-eyebrow">AJC AT A GLANCE</span>
          </div>
          <div class="glance-mobile-cards" id="ajc-glance-mobile-cards">
            ${points.map((pt, i) => `
              <div class="glance-mobile-slide${i === 0 ? ' active' : ''}"
                   data-mobile-index="${i}">
                <span class="glance-mobile-val">${pt.metric}</span>
                <span class="glance-mobile-sep" aria-hidden="true">&middot;</span>
                <span class="glance-mobile-lbl">${pt.label}</span>
              </div>
            `).join('')}
          </div>
          <div class="glance-mobile-dots" id="ajc-glance-mobile-dots" aria-hidden="true">
            ${points.map((_, i) => `
              <button type="button"
                      class="glance-dot-pip${i === 0 ? ' active' : ''}"
                      data-dot-index="${i}"
                      tabindex="-1"
                      aria-label="Proof point ${i + 1}"></button>
            `).join('')}
          </div>
        </div>

      </a>
    </section>
  `;
}

/**
 * setupAtAGlanceCarousel
 * Controls pause/resume for desktop marquee and slide progression for mobile carousel.
 * Respects prefers-reduced-motion.
 */
export function setupAtAGlanceCarousel() {
  const linkEl      = document.getElementById('ajc-glance-link');
  const trackEl     = document.getElementById('ajc-glance-track');
  const mobileCards = document.getElementById('ajc-glance-mobile-cards');
  const dotsEl      = document.getElementById('ajc-glance-mobile-dots');

  if (!linkEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Desktop/Tablet marquee hover/focus pause controls
  if (trackEl) {
    const pauseMarquee  = () => trackEl.classList.add('paused');
    const resumeMarquee = () => trackEl.classList.remove('paused');

    linkEl.addEventListener('mouseenter', pauseMarquee);
    linkEl.addEventListener('mouseleave', resumeMarquee);
    linkEl.addEventListener('focusin',   pauseMarquee);
    linkEl.addEventListener('focusout',  resumeMarquee);
  }

  // Mobile Carousel logic (active on <= 640px)
  if (!mobileCards || prefersReduced) return;

  const slides  = Array.from(mobileCards.querySelectorAll('.glance-mobile-slide'));
  const dotPips = dotsEl ? Array.from(dotsEl.querySelectorAll('.glance-dot-pip')) : [];
  const total   = slides.length;
  let current   = 0;
  let timer     = null;
  const SLIDE_INTERVAL = 4200;

  function goTo(idx) {
    slides[current]?.classList.remove('active');
    dotPips[current]?.classList.remove('active');
    current = ((idx % total) + total) % total;
    slides[current]?.classList.add('active');
    dotPips[current]?.classList.add('active');
  }

  function next() {
    goTo(current + 1);
  }

  function startMobileTimer() {
    if (timer || prefersReduced) return;
    timer = setInterval(next, SLIDE_INTERVAL);
  }

  function stopMobileTimer() {
    clearInterval(timer);
    timer = null;
  }

  // Dot pip clicks
  dotPips.forEach((pip, i) => {
    pip.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      stopMobileTimer();
      goTo(i);
      setTimeout(startMobileTimer, SLIDE_INTERVAL);
    });
  });

  // Touch / swipe gestures
  let touchStartX = 0;
  let touchStartY = 0;

  mobileCards.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    stopMobileTimer();
  }, { passive: true });

  mobileCards.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 30) {
      goTo(dx > 0 ? current + 1 : current - 1);
    }
    setTimeout(startMobileTimer, SLIDE_INTERVAL);
  }, { passive: true });

  // Start mobile rotation
  startMobileTimer();
}
