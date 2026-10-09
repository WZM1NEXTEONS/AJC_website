/**
 * Home View - AJC Jewel Manufacturers Limited
 * UX/UI Refinement Pass - Strictly follows Approved Homepage Strategy:
 * 01 Header (Global)
 * 02 Hero (Editorial, industrial luxury, restrained gradient, B2B focus)
 * 03 AJC at a Glance (Compact trust/capability strip replacing old standalone statement & ticker)
 * 04 Product Discovery (8 approved categories with distinct imagery and neutral labels)
 * 05 Featured Collections (Curated editorial showcase distinguishing collections from products)
 * 06 Manufacturing Capability (Design, Process, Craftsmanship & Quality process sequence)
 * 07 Why AJC / Manufacturing Proof (Grounded B2B manufacturing partner justification)
 * 08 Legacy / Our Story (Verified 1999, 2014, 2018, 2022 timeline)
 * 09 Investor Relations + Market Snapshot Utility (Restrained public company presence)
 * 10 Business Enquiry CTA (Culmination of B2B commercial journey)
 * 11 Footer (Global, corrected 5-group IA)
 */

import { COMPANY_INFO, CATEGORIES, COLLECTIONS, MILESTONES } from '../data/content.js';
import { renderAtAGlance, setupAtAGlanceCarousel } from '../components/AtAGlance.js';
import { renderMarketSnapshot, renderMarketPill, setupMarketPillDemo } from '../components/MarketSnapshot.js';

export function renderHomeView() {
  // Manufacturing 5-stage conceptual process sequence per Section 8
  const manufacturingStages = [
    {
      num: "01",
      title: "Design & CAD",
      summary: "In-house 3D CAD modeling, digital weight optimization, and prototyping.",
      tag: "DIGITAL R&D"
    },
    {
      num: "02",
      title: "Wax Modeling",
      summary: "High-resolution wax 3D printing and precision calibrated tree assembly.",
      tag: "WAX ASSEMBLY"
    },
    {
      num: "03",
      title: "Investment Casting",
      summary: "Vacuum induction melting and casting to prevent micro-porosity and oxidation.",
      tag: "INDUCTION CASTING"
    },
    {
      num: "04",
      title: "Craftsmanship & Setting",
      summary: "Hand filing, mechanical jointing, microscope stone setting, and lap finishing.",
      tag: "BENCH CRAFT"
    },
    {
      num: "05",
      title: "Multi-Stage Inspection",
      summary: "Metallurgical karat verification, dimension audits, and finish certification.",
      tag: "QUALITY AUDIT"
    }
  ];

  // Verified B2B proof points with context per Section 9
  const whyAjcProofs = [
    {
      metric: "15,000 sq ft",
      label: "Manufacturing Facility",
      detail: "Dedicated manufacturing premises at Inkel Industrial Park, Malappuram, housing production machinery and benches."
    },
    {
      metric: "~100",
      label: "Skilled Workforce",
      detail: "Skilled workforce supporting jewellery manufacturing, CAD development, and related production activities."
    },
    {
      metric: "In-house",
      label: "Design & CAD Studio",
      detail: "In-house design and CAD capabilities supporting product development, proprietary lines, and client specifications."
    },
    {
      metric: "Multi-stage",
      label: "Quality Protocol",
      detail: "Quality inspection throughout the manufacturing process from wax check to final polish."
    }
  ];

  return `
    <div class="page-home">
      <!-- 02 HERO SECTION -->
      <section class="ref-hero-wrapper" aria-label="Hero Introduction">
        <div class="container" style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: stretch; width: 100%; padding-top: 36px; padding-bottom: 32px;">
          <div class="ref-hero-grid">
            <!-- Left Column: Editorial B2B Jewellery Manufacturing Positioning -->
            <div class="ref-hero-text-block">
              <!-- Live Market Pill: compact horizontal capsule positioned immediately above eyebrow -->
              <div class="hero-market-pill-wrapper">
                ${renderMarketPill()}
              </div>
              <span class="mono-tag" style="color: #6C5432; font-weight: 600; letter-spacing: 0.1em;">
                JEWELLERY MANUFACTURING &amp; WHOLESALE B2B SUPPLY
              </span>
              <h1 class="ref-hero-title">
                Precision Gold Jewellery Manufacturing.
              </h1>
              <p class="ref-hero-desc">
                AJC Jewel Manufacturers Limited is a jewellery manufacturer and B2B supplier based in Malappuram, Kerala, combining in-house CAD, modern manufacturing and skilled craftsmanship.
              </p>
              <!-- Primary & Secondary CTAs explicitly required by Section 04 -->
              <div class="ref-hero-buttons">
                <a href="#/products" class="btn-pill-dark">
                  Explore Products &rarr;
                </a>
                <a href="#/enquiry" class="btn-pill-outline">
                  Start a Business Enquiry &rarr;
                </a>
              </div>
            </div>

            <!-- Right Column: Authentic Master Goldsmith Craftsmanship & Floating Preview Card -->
            <div class="ref-hero-visual-side">
              <!-- Goldsmith Craftsmanship Image -->
              <div class="ref-hero-silhouette-art">
                <img src="/images/hero_gold_craft.jpg" alt="Master goldsmith bench craftsmanship at AJC" loading="eager">
              </div>

              <!-- Floating Preview Card -->
              <div class="floating-preview-card">
                <div class="floating-preview-thumb">
                  <img src="/images/hero_featured_ring.jpg" alt="Fine 22K Gold Signet Ring" id="hero-floating-img">
                  <div class="floating-preview-overlay-title" id="hero-floating-title">
                    22K Heritage Signet Ring
                  </div>
                </div>
                <div class="floating-pagination-bar">
                  <button type="button" class="floating-page-btn" id="floating-prev-label" aria-label="Slide 01">01</button>
                  <div class="pagination-track-segment active" id="floating-track-1"></div>
                  <button type="button" class="floating-page-btn" id="floating-next-label-1" aria-label="Slide 02">02</button>
                  <div class="pagination-track-segment" id="floating-track-2"></div>
                  <button type="button" class="floating-page-btn" id="floating-next-label-2" aria-label="Slide 03">03</button>
                </div>
                <div style="font-size: 0.72rem; color: #9E9E9E; text-align: center; margin-top: 8px; font-family: var(--font-mono);">
                  Inkel Industrial Park, Malappuram
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 03 AJC AT A GLANCE (Compact trust/capability scan strip) -->
      ${renderAtAGlance()}

      <!-- 04 PRODUCT DISCOVERY (8 Approved B2B Categories) -->
      <section class="section-discovery-ref" id="product-discovery" aria-label="Product Categories">
        <div class="container">
          <div class="section-header-row-ref">
            <div>
              <span class="eyebrow"><span class="eyebrow-accent-dot"></span> PRODUCT CATEGORIES</span>
              <h2 class="section-title">Explore Our Jewellery</h2>
            </div>
            <div style="display: flex; align-items: center; gap: 16px;">
              <span style="font-size: 0.85rem; color: #7E7E7E;">8 B2B Categories</span>
              <a href="#/products" class="btn-text">
                View All Products &rarr;
              </a>
            </div>
          </div>

          <div class="categories-grid-ref">
            ${CATEGORIES.map(cat => `
              <article class="category-card-ref" data-category-url="#/products?category=${cat.slug}" tabindex="0" role="article" aria-label="${cat.name} category">
                <a href="#/products?category=${cat.slug}" class="category-card-image-ref" tabindex="-1" aria-hidden="true">
                  <img src="${cat.image}" alt="${cat.name} Gold Jewellery Category" loading="lazy">
                </a>
                <div class="category-card-content-ref">
                  <span class="mono-tag">CATEGORY</span>
                  <h3 class="category-card-title-ref">
                    <a href="#/products?category=${cat.slug}" style="color: inherit; text-decoration: none;">${cat.name}</a>
                  </h3>
                  <p class="category-card-desc-ref">${cat.description}</p>
                  <a href="#/products?category=${cat.slug}" class="btn-text" aria-label="Explore ${cat.name} category">
                    Explore ${cat.name} &rarr;
                  </a>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 05 FEATURED COLLECTIONS (Curated editorial showcase) -->
      <section class="section-collections-ref" id="featured-collections" aria-label="Featured Collections">
        <div class="container">
          <div class="section-header-row-ref">
            <div>
              <span class="eyebrow"><span class="eyebrow-accent-dot"></span> FEATURED COLLECTIONS</span>
              <h2 class="section-title">Explore Our Collections</h2>
            </div>
            <a href="#/collections" class="btn-text">
              View All Collections &rarr;
            </a>
          </div>

          <div class="collections-grid-ref">
            <!-- Hero Collection Feature -->
            <article class="collection-hero-card-ref">
              <img src="/images/hero_gold_craft.jpg" alt="Featured Collections fine gold design" loading="lazy">
              <div class="collection-hero-content-ref">
                <span class="mono-tag" style="color: var(--color-gold-bright); margin-bottom: 8px; display: block;">CURATED SHOWCASE</span>
                <h3 style="font-family: var(--font-sans); font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px; line-height: 1.15;">
                  Featured Collections
                </h3>
                <p style="color: #CCCCCC; font-size: 1.05rem; line-height: 1.6; margin-bottom: 24px;">
                  Representative designs reflecting AJC's blend of regional craftsmanship and contemporary weight-optimized manufacturing.
                </p>
                <a href="#/collections?id=featured-collections" class="btn-pill-white">
                  Discover Collection &rarr;
                </a>
              </div>
            </article>

            <!-- Secondary Approved Collections -->
            <div class="collections-side-stack">
              ${COLLECTIONS.slice(1, 4).map(col => `
                <article class="collection-mini-card-ref">
                  <div class="collection-mini-img-ref">
                    <img src="${col.slug === 'mens-collection' ? '/images/hero_featured_ring.jpg' : col.slug === 'new-designs' ? '/images/category_earrings.jpg' : '/images/category_necklaces.jpg'}" alt="${col.name}" loading="lazy">
                  </div>
                  <div class="collection-mini-body-ref">
                    <span class="mono-tag" style="margin-bottom: 4px;">COLLECTION</span>
                    <h4 style="font-family: var(--font-sans); font-size: 1.18rem; font-weight: 700; color: #FFFFFF; margin-bottom: 6px;">
                      ${col.name}
                    </h4>
                    <p style="font-size: 0.84rem; color: #8E8E8E; line-height: 1.5; margin-bottom: 12px;">
                      ${col.tagline}
                    </p>
                    <a href="#/collections?id=${col.id}" class="btn-text" style="font-size: 0.8rem;" aria-label="View ${col.name} details">
                      View Details &rarr;
                    </a>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 06 MANUFACTURING CAPABILITY (Process & Craftsmanship Journey) -->
      <section class="section-mfg-ref" id="manufacturing-capability" aria-label="Manufacturing Capabilities">
        <div class="container">
          <div class="section-header-row-ref">
            <div>
              <span class="eyebrow"><span class="eyebrow-accent-dot"></span> MANUFACTURING CAPABILITY</span>
              <h2 class="section-title">Design, Process, Craftsmanship &amp; Quality</h2>
            </div>
            <a href="#/manufacturing" class="btn-text">
              Explore Manufacturing &rarr;
            </a>
          </div>

          <p class="lead-text" style="max-width: 820px; margin-bottom: 40px;">
            AJC integrates computer-aided engineering, vacuum casting technology, and master hand goldsmithing into a disciplined manufacturing pipeline.
          </p>

          <!-- Stepped Process Sequence (Breaking Card Fatigue) -->
          <div class="mfg-process-timeline" role="list">
            ${manufacturingStages.map((stage, idx) => `
              <div class="mfg-process-step" role="listitem">
                <div class="mfg-step-top">
                  <span class="mfg-step-num">${stage.num}</span>
                  <div class="mfg-step-line" aria-hidden="true"></div>
                </div>
                <div class="mfg-step-content">
                  <span class="mono-tag" style="font-size: 0.68rem; margin-bottom: 6px; display: block;">${stage.tag}</span>
                  <h3 class="mfg-step-title">${stage.title}</h3>
                  <p class="mfg-step-desc">${stage.summary}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Editorial Manufacturing Proof Callout Banner -->
          <div class="mfg-editorial-banner">
            <div class="mfg-editorial-media">
              <img src="/images/hero_gold_craft.jpg" alt="Master goldsmith bench assembly at AJC facility" loading="lazy">
            </div>
            <div class="mfg-editorial-copy">
              <span class="mono-tag" style="color: var(--color-gold-bright); margin-bottom: 8px;">INTEGRATED CAPABILITY</span>
              <h3 style="font-size: 1.5rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px;">
                From 3D CAD Concept to Certified Batch Delivery
              </h3>
              <p style="font-size: 0.92rem; color: #A0A0A0; line-height: 1.65; margin-bottom: 20px;">
                Operating in a 15,000 sq ft manufacturing facility at Inkel Industrial Park, Malappuram. Our production teams work under documented stage-gate quality protocols, ensuring tight tolerances and consistent metallurgy across volume B2B supply.
              </p>
              <a href="#/manufacturing" class="btn-pill-outline-white btn-sm">
                Explore Full Infrastructure &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 07 WHY AJC / MANUFACTURING PROOF (Grounded B2B Justification) -->
      <section class="section-why-ajc" id="why-ajc" aria-label="Why Choose AJC">
        <div class="container">
          <div class="why-ajc-layout">
            <!-- Left Side: Editorial Statement Block -->
            <div class="why-ajc-narrative">
              <span class="eyebrow"><span class="eyebrow-accent-dot"></span> WHY AJC</span>
              <h2 class="section-title" style="margin-bottom: 16px;">
                Manufacturing Built for B2B Jewellery Supply
              </h2>
              <p class="lead-text" style="margin-bottom: 24px;">
                Grounded strictly in verified operational infrastructure and capabilities. We provide commercial retailers with dependable manufacturing scale, metallurgical precision, and disciplined delivery.
              </p>
              <div class="why-ajc-context-tag">
                <span class="context-bullet"></span>
                <span>Inkel Industrial Park, Malappuram, Kerala</span>
              </div>
            </div>

            <!-- Right Side: 4 Structured Factual Proof Points -->
            <div class="why-ajc-proof-grid">
              ${whyAjcProofs.map(p => `
                <div class="why-proof-item">
                  <div class="why-proof-metric">${p.metric}</div>
                  <h3 class="why-proof-label">${p.label}</h3>
                  <p class="why-proof-detail">${p.detail}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 08 LEGACY / OUR STORY (Exact 1999, 2014, 2018, 2022 Milestones) -->
      <section class="section-legacy-ref" id="our-story" aria-label="Company Heritage">
        <div class="container">
          <div class="section-header-row-ref">
            <div>
              <span class="eyebrow"><span class="eyebrow-accent-dot"></span> OUR STORY</span>
              <h2 class="section-title">From Retail Beginnings to Jewellery Manufacturing</h2>
            </div>
            <a href="#/about" class="btn-pill-outline-white">
              Explore Our Story &rarr;
            </a>
          </div>

          <p class="lead-text" style="max-width: 800px;">
            The verified trajectory of AJC Jewel Manufacturers Limited from retail beginnings to institutional manufacturing scale.
          </p>

          <div class="timeline-grid-ref" role="list">
            ${MILESTONES.map(m => `
              <div class="milestone-item-ref" role="listitem">
                <div class="milestone-year-bubble-ref">${m.year}</div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">${m.title}</h3>
                <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.6;">${m.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 09 INVESTOR RELATIONS (Public Company & Restrained Market Snapshot Utility) -->
      <section class="section-investors-ref" id="investor-relations" aria-label="Investor Relations">
        <div class="container">
          <div class="investor-section-grid">
            <!-- Left Column: Corporate Information & Actions -->
            <div class="investor-narrative-block">
              <span class="eyebrow" style="color: var(--color-gold-bright);">
                <span class="eyebrow-accent-dot"></span> INVESTOR RELATIONS
              </span>
              <h2 class="section-title" style="margin-bottom: 8px;">
                ${COMPANY_INFO.name}
              </h2>
              <div style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--color-gold-bright); margin-bottom: 16px;">
                ${COMPANY_INFO.status}
              </div>
              <p class="lead-text" style="color: #A0A0A0; margin-bottom: 28px;">
                Corporate information, financial reporting, shareholder information, disclosures and governance resources.
              </p>
              <div style="display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 32px;">
                <a href="#/investors" class="btn-pill-white">
                  View Investor Relations &rarr;
                </a>
                <a href="#/investors?section=financials" class="btn-pill-outline-white">
                  Financial Information
                </a>
              </div>

              <!-- Section 12 Compliant Market Status Utility (Secondary, non-competing) -->
              <div class="investor-market-snapshot-wrapper">
                ${renderMarketSnapshot()}
              </div>
            </div>

            <!-- Right Column: Statutory Investor Destinations -->
            <div class="investor-destinations-grid">
              <a href="#/investors?section=ipo-listing" class="investor-destination-card" aria-label="IPO and Listing issue documents">
                <span class="mono-tag">STATUTORY RECORDS</span>
                <span class="destination-card-title">IPO &amp; Listing</span>
                <span class="destination-card-desc">Issue Documents &rarr;</span>
              </a>

              <a href="#/investors?section=financials" class="investor-destination-card" aria-label="Financial reports and quarterly results">
                <span class="mono-tag">FINANCIAL DISCLOSURES</span>
                <span class="destination-card-title">Financial Information</span>
                <span class="destination-card-desc">Reports &amp; Results &rarr;</span>
              </a>

              <a href="#/investors?section=shareholding" class="investor-destination-card" aria-label="Shareholding pattern and distribution filings">
                <span class="mono-tag">SHAREHOLDING PATTERNS</span>
                <span class="destination-card-title">Shareholder Information</span>
                <span class="destination-card-desc">Filing Disclosures &rarr;</span>
              </a>

              <a href="#/investors?section=governance" class="investor-destination-card" aria-label="Board policies and corporate governance">
                <span class="mono-tag">BOARD &amp; POLICIES</span>
                <span class="destination-card-title">Corporate Governance</span>
                <span class="destination-card-desc">Policies &amp; Committees &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 10 BUSINESS ENQUIRY CTA (Culmination of B2B Commercial Journey) -->
      <section class="section-cta-ref" id="commercial-cta" aria-label="Commercial Call to Action">
        <div class="container">
          <div class="cta-box-ref">
            <span class="mono-tag" style="color: var(--color-gold-bright); margin-bottom: 12px; letter-spacing: 0.1em;">
              START A BUSINESS CONVERSATION
            </span>
            <h2 class="section-title" style="max-width: 760px; margin-bottom: 16px;">
              Looking for a Jewellery Manufacturing Partner?
            </h2>
            <p style="color: #B5B5B5; max-width: 640px; font-size: 1.1rem; margin-bottom: 32px; line-height: 1.6;">
              Discuss wholesale sourcing, custom jewellery or manufacturing requirements with AJC.
            </p>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; justify-content: center;">
              <a href="#/enquiry" class="btn-pill-white">
                Start a Business Enquiry &rarr;
              </a>
              <a href="#/contact" class="btn-pill-outline-white">
                Contact Office &rarr;
              </a>
            </div>
            <div style="font-size: 0.8rem; color: #7E7E7E; margin-top: 28px; font-family: var(--font-mono);">
              AJC Jewel Manufacturers Limited &middot; 15,000 sq ft facility at Inkel Industrial Park, Malappuram
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupHomeInteractions() {
  const floatingSlides = [
    { title: "22K Heritage Signet Ring", img: "/images/hero_featured_ring.jpg" },
    { title: "Articulated Choker Series", img: "/images/category_necklaces.jpg" },
    { title: "Fluted Torus Temple Line", img: "/images/category_bangles.jpg" }
  ];

  let currentSlide = 0;
  const imgEl = document.getElementById('hero-floating-img');
  const titleEl = document.getElementById('hero-floating-title');
  const track1 = document.getElementById('floating-track-1');
  const track2 = document.getElementById('floating-track-2');
  const prevLabel = document.getElementById('floating-prev-label');
  const nextLabel1 = document.getElementById('floating-next-label-1');
  const nextLabel2 = document.getElementById('floating-next-label-2');

  function updateSlide(idx) {
    currentSlide = idx;
    if (imgEl) imgEl.src = floatingSlides[idx].img;
    if (titleEl) titleEl.textContent = floatingSlides[idx].title;

    if (track1 && track2) {
      if (idx === 0) {
        track1.classList.add('active');
        track2.classList.remove('active');
      } else if (idx === 1) {
        track1.classList.remove('active');
        track2.classList.add('active');
      } else {
        track1.classList.add('active');
        track2.classList.add('active');
      }
    }
  }

  prevLabel?.addEventListener('click', () => updateSlide(0));
  nextLabel1?.addEventListener('click', () => updateSlide(1));
  nextLabel2?.addEventListener('click', () => updateSlide(2));

  // Hero market pill — simulated demo data rotation
  setupMarketPillDemo();

  // At a Glance — manufacturing credibility carousel
  setupAtAGlanceCarousel();

  // Category Cards — whole card click navigation
  document.querySelectorAll('.category-card-ref').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        const url = card.getAttribute('data-category-url');
        if (url) window.location.hash = url;
      }
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        const url = card.getAttribute('data-category-url');
        if (url) window.location.hash = url;
      }
    });
  });
}

