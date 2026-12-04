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
    {
      title: "In-house CAD & Design",
      desc: "Design and development capabilities",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
    },
    {
      title: "15,000 sq ft Facility",
      desc: "Manufacturing facility in Malappuram",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 7v14M21 7v14M6 11h3M6 15h3M15 11h3M15 15h3M9 3l3 4h-6z"/></svg>`
    },
    {
      title: "~100 Skilled Employees",
      desc: "A team supporting jewellery production",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
      title: "Multi-stage Quality Inspection",
      desc: "Quality checks throughout production",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`
    }
  ];

  // Helper to render one proof-point sequence
  const renderSequence = () => `
    <div class="glance-sequence-segment">
      ${points.map(pt => `
        <div class="glance-figma-item">
          <div class="glance-figma-icon">${pt.icon}</div>
          <div class="glance-figma-text">
            <span class="glance-figma-title">${pt.title}</span>
            <span class="glance-figma-desc">${pt.desc}</span>
          </div>
        </div>
        <div class="glance-figma-divider" aria-hidden="true"></div>
      `).join('')}
    </div>
  `;

  return `
    <section class="section-at-a-glance figma-trust-strip" id="ajc-glance-section" aria-label="AJC Manufacturing Credibility and Capabilities">
      <a href="#/manufacturing"
         class="at-a-glance-link"
         id="ajc-glance-link"
         aria-label="AJC at a Glance: In-house CAD & Design, 15,000 sq ft facility in Malappuram, ~100 skilled employees, multi-stage quality inspection. Click to view Manufacturing Overview.">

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
          <div class="glance-mobile-cards" id="ajc-glance-mobile-cards">
            ${points.map((pt, i) => `
              <div class="glance-mobile-slide${i === 0 ? ' active' : ''}"
                   data-mobile-index="${i}">
                <div class="glance-figma-icon">${pt.icon}</div>
                <div class="glance-figma-text">
                  <span class="glance-figma-title">${pt.title}</span>
                  <span class="glance-figma-desc">${pt.desc}</span>
                </div>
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
