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

import { COMPANY_INFO, CATEGORIES, COLLECTIONS, MILESTONES, PRODUCTS } from '../data/content.js';
import { renderAtAGlance, setupAtAGlanceCarousel } from '../components/AtAGlance.js';
import { renderMarketSnapshot, renderMarketPill, setupMarketPillDemo } from '../components/MarketSnapshot.js';
import { renderProductCard } from '../components/ProductCard.js';
import { openProductDialog } from '../components/ProductModal.js';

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

  // Curated 8 products for "Explore Our Jewellery" 4x2 grid
  const homeJewelleryConfig = [
    { id: "AJC-RN-101", img: "/images/figma_cat_ring.png", ribbon: "In Stock" },
    { id: "AJC-ER-204", img: "/FigmaImages/image_04.png", ribbon: "In Stock" },
    { id: "AJC-AK-602", img: "/FigmaImages/image_07.jpg", ribbon: "Bestseller" },
    { id: "AJC-BR-412", img: "/images/pdt_gold_bar_cuff.png", ribbon: "In Stock" },
    { id: "AJC-ER-205", img: "/images/pdt_pearl_stud.png", ribbon: "New Arrival" },
    { id: "AJC-NJ-805", img: "/images/pdt_geometric_pendant.png", ribbon: "Custom CAD" },
    { id: "AJC-BG-515", img: "/images/pdt_stackable_bangle.png", ribbon: "Bestseller" },
    { id: "AJC-NK-308", img: "/images/pdt_diamond_solitaire.png", ribbon: "In Stock" }
  ];

  const homeJewelleryCards = homeJewelleryConfig.map(cfg => {
    const product = PRODUCTS.find(p => p.id === cfg.id) || PRODUCTS[0];
    return { ...product, displayImg: cfg.img, ribbon: cfg.ribbon };
  });

  return `
    <div class="page-home">
      <!-- 02 HERO SECTION WITH APPROVED FIGMA ROTATING CAROUSEL -->
      <section class="figma-hero-section" id="hero-carousel" aria-label="Hero Introduction">
        <!-- Hero background image container with crossfade slides -->
        <div class="figma-hero-slides-wrapper" id="hero-slides-wrapper">
          <div class="figma-hero-slide active" data-slide-index="0">
            <img src="/FigmaImages/image_01.png" alt="Precision diamond and jewellery inspection at AJC facility" class="figma-hero-bg-img" loading="eager">
          </div>
          <div class="figma-hero-slide" data-slide-index="1">
            <img src="/images/home_hero_leopard_banner.jpg" alt="Precision in Every Process. Craftsmanship in Every Detail." class="figma-hero-bg-img figma-hero-bg-img-full" loading="lazy">
          </div>
          <div class="figma-hero-slide" data-slide-index="2">
            <img src="/images/figma_hero_jeweler.png" alt="Master jeweller craftsmanship at AJC workshop" class="figma-hero-bg-img" loading="lazy">
          </div>
        </div>

        <div class="container figma-hero-container">
          <!-- Left Column Content Frame (matching Figma dimensions) -->
          <div class="figma-hero-content-col">
            <!-- Live Market Pill: compact horizontal capsule positioned immediately above headline -->
            <div class="hero-market-pill-wrapper">
              ${renderMarketPill()}
            </div>

            <!-- Hero Headline (Matching Figma Screenshot 3) -->
            <h1 class="figma-hero-headline" id="hero-headline">
              A Manufacturing Partner for Your Next Collection.
            </h1>

            <!-- Hero Description -->
            <p class="figma-hero-desc" id="hero-desc">
              Looking for a jewellery manufacturing partner? Connect with AJC to discuss your product range and business requirements.
            </p>

            <!-- Approved Action Buttons -->
            <div class="figma-hero-ctas">
              <a href="#/enquiry" class="btn-figma-hero-primary" id="hero-primary-cta">
                Start a Business Enquiry
              </a>
              <a href="#/contact" class="btn-figma-hero-secondary" id="hero-secondary-cta">
                Contact AJC
              </a>
            </div>

            <!-- Corporate Status Public Company Badge -->
            <div class="figma-hero-corp-badge">
              <div class="corp-badge-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <div class="corp-badge-text">
                <span class="corp-badge-name">AJC Jewel Manufacturers Limited</span>
                <div class="corp-badge-sub">
                  <span>Public Company</span>
                  <span class="sep">&middot;</span>
                  <a href="#/investors" class="corp-investor-link">Investor relations &rarr;</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Vertical Carousel Capsule Indicators on Right (matching Figma) -->
          <div class="figma-hero-indicators" role="tablist" aria-label="Hero Carousel Slides">
            <button type="button" class="figma-hero-indicator-bar active" data-indicator-index="0" role="tab" aria-selected="true" aria-label="Slide 1"></button>
            <button type="button" class="figma-hero-indicator-bar" data-indicator-index="1" role="tab" aria-selected="false" aria-label="Slide 2"></button>
            <button type="button" class="figma-hero-indicator-bar" data-indicator-index="2" role="tab" aria-selected="false" aria-label="Slide 3"></button>
          </div>
        </div>

        <!-- Soft bottom gradient blend -->
        <div class="figma-hero-bottom-gradient" aria-hidden="true"></div>
      </section>

      <!-- 03 PRODUCT-CATEGORY CARDS OVERLAPPING THE HERO (Figma #188:38253) -->
      <section class="figma-overlap-categories-section" aria-label="Product Categories">
        <div class="container">
          <div class="figma-categories-carousel-wrap">
            <div class="figma-categories-track" id="category-cards-track">
              <!-- Card 1: Rings -->
              <article class="figma-category-card" data-category-url="#/collections" tabindex="0" role="article" aria-label="Rings Category">
                <div class="category-card-top">
                  <span class="category-card-label">Categories</span>
                  <h3 class="category-card-heading">Rings</h3>
                </div>
                <div class="category-card-img-wrap">
                  <img src="/images/figma_cat_ring.png" alt="Fine Gold Rings" loading="lazy">
                </div>
                <div class="category-card-bottom">
                  <a href="#/enquiry?category=rings" class="category-price-pill">
                    Enquire Now
                  </a>
                  <a href="#/collections" class="category-arrow-btn" aria-label="Explore Rings collection">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </article>

              <!-- Card 2: Pendants -->
              <article class="figma-category-card" data-category-url="#/collections" tabindex="0" role="article" aria-label="Pendants Category">
                <div class="category-card-top">
                  <span class="category-card-label">Categories</span>
                  <h3 class="category-card-heading">Pendants</h3>
                </div>
                <div class="category-card-img-wrap">
                  <img src="/images/figma_cat_pendant.png" alt="Fine Gold Pendants" loading="lazy">
                </div>
                <div class="category-card-bottom">
                  <a href="#/enquiry?category=necklaces" class="category-price-pill">
                    Enquire Now
                  </a>
                  <a href="#/collections" class="category-arrow-btn" aria-label="Explore Pendants collection">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </article>

              <!-- Card 3: Bracelets -->
              <article class="figma-category-card" data-category-url="#/collections" tabindex="0" role="article" aria-label="Bracelets Category">
                <div class="category-card-top">
                  <span class="category-card-label">Categories</span>
                  <h3 class="category-card-heading">Bracelets</h3>
                </div>
                <div class="category-card-img-wrap">
                  <img src="/images/figma_cat_bracelet.png" alt="Fine Gold Bracelets" loading="lazy">
                </div>
                <div class="category-card-bottom">
                  <a href="#/enquiry?category=bracelets" class="category-price-pill">
                    Enquire Now
                  </a>
                  <a href="#/collections" class="category-arrow-btn" aria-label="Explore Bracelets collection">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- 04 CONTINUOUSLY AUTO-SCROLLING MANUFACTURING TRUST STRIP -->
      ${renderAtAGlance()}

      <!-- 05 MANUFACTURING CAPABILITY (Light Cream Section + Dark Editorial Card) -->
      <section class="section-mfg-ref" id="manufacturing-capability" aria-label="Manufacturing Capabilities">
        <div class="container">
          <div class="section-header-row-ref">
            <div>
              <div class="eyebrow-figma light">
                <span class="orange-dot" aria-hidden="true"></span>
                <span>Manufacturing Capability</span>
              </div>
              <h2 class="home-section-title-dark">Design, Process, <span class="serif-gold-accent">Craftsmanship &amp; Quality</span></h2>
            </div>
            <a href="#/manufacturing" class="btn-view-all-pill">
              Explore Manufacturing &rarr;
            </a>
          </div>

          <p class="lead-text mfg-light-lead">
            AJC integrates computer-aided engineering, vacuum casting technology, and master hand goldsmithing into a disciplined manufacturing pipeline.
          </p>

          <!-- Stepped Process Sequence (01 to 05) -->
          <div class="mfg-process-timeline" role="list">
            ${manufacturingStages.map((stage) => `
              <div class="mfg-process-step" role="listitem">
                <div class="mfg-step-top">
                  <span class="mfg-step-num">${stage.num}</span>
                  <div class="mfg-step-line" aria-hidden="true"></div>
                </div>
                <div class="mfg-step-content">
                  <span class="mono-tag mfg-step-tag">${stage.tag}</span>
                  <h3 class="mfg-step-title">${stage.title}</h3>
                  <p class="mfg-step-desc">${stage.summary}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Editorial Dark Card: Manufacturing Precision, Shaped by Craftsmanship (#188:37703) -->
          <div class="home-mfg-editorial-card">
            <div class="home-mfg-editorial-content">
              <span class="home-mfg-tag">AJC Manufacturing</span>
              <h3 class="home-mfg-editorial-title">
                Manufacturing Precision, Shaped by Craftsmanship
              </h3>
              <p class="home-mfg-editorial-desc">
                From design and CAD to jewellery making and finishing, AJC brings together manufacturing capabilities and skilled craftsmanship to serve jewellery businesses.
              </p>
              <a href="#/manufacturing" class="btn-pill-border-white">
                Explore Our manufacturing
              </a>
            </div>
            <div class="home-mfg-editorial-media">
              <img src="/images/figma_mfg_bench.png" alt="Master goldsmith bench assembly at AJC facility" loading="lazy">
            </div>
          </div>
        </div>
      </section>

      <!-- 06 EXPLORE OUR JEWELLERY SECTION (4x2 Product Grid) -->
      <section class="home-jewellery-section" id="explore-jewellery" aria-label="Explore Our Jewellery">
        <div class="container">
          <div class="home-section-header-flex">
            <div>
              <div class="eyebrow-figma light">
                <span class="orange-dot" aria-hidden="true"></span>
                <span>Wholesale Catalogue</span>
              </div>
              <h2 class="home-section-title-dark">
                Explore <span class="serif-gold-accent">Our Jewellery</span>
              </h2>
            </div>
            <a href="#/collections" class="btn-view-all-pill">
              View All &rarr;
            </a>
          </div>

          <div class="home-products-8-grid">
            ${homeJewelleryCards.map(item => {
    const detailUrl = `#/product/${item.id}`;
    const enquiryUrl = `#/enquiry?product=${encodeURIComponent(item.code)}&category=${encodeURIComponent(item.categoryName)}&name=${encodeURIComponent(item.name)}`;
    return `
                <article class="home-product-card-ref" data-product-id="${item.id}" data-product-name="${item.name}" data-product-category="${item.categoryName}" data-product-img="${item.displayImg}" tabindex="0">
                  <span class="home-product-ribbon">${item.ribbon}</span>
                  <div class="home-product-img-box" aria-label="Preview ${item.name}">
                    <img src="${item.displayImg}" alt="${item.name} - ${item.categoryName}" loading="lazy">
                  </div>
                  <span class="home-product-cat">${item.categoryName}</span>
                  <h3 class="home-product-name">
                    ${item.name}
                  </h3>
                  <p class="home-product-desc">${item.description}</p>
                  <div class="home-product-btns single">
                    <a href="${enquiryUrl}" class="btn-pdt-enquire" data-prevent-card-nav="true">Enquire</a>
                  </div>
                </article>
              `;
  }).join('')}
          </div>
        </div>
      </section>

      <!-- 07 EXPLORE OUR COLLECTIONS SECTION (Editorial Banner + 3 Collection Cards) -->
      <section class="home-collections-ref-section" id="explore-collections" aria-label="Explore Our Collections">
        <div class="container">
          <div class="home-section-header-flex">
            <div>
              <div class="eyebrow-figma light">
                <span class="orange-dot" aria-hidden="true"></span>
                <span>Design Series</span>
              </div>
              <h2 class="home-section-title-dark">
                Explore <span class="serif-gold-accent">Our Collections</span>
              </h2>
            </div>
          </div>

          <!-- Top Wide Featured Collection Banner -->
          <article class="home-collections-main-banner">
            <img src="/images/figma_col_featured.png" alt="Featured Collections gold jewellery crafting" class="home-col-banner-bg" loading="lazy">
            <div class="home-col-banner-overlay">
              <span class="home-col-cap-tag">CURATED SHOWCASE</span>
              <h3 class="home-col-banner-title">Featured Collections</h3>
              <p class="home-col-banner-desc">
                Representative designs reflecting AJC's blend of South Indian craftsmanship and contemporary weight-optimized manufacturing.
              </p>
              <a href="#/collections?id=featured-collections" class="btn-col-subcard-white">
                Explore Collection
              </a>
            </div>
          </article>

          <!-- Bottom 3-Column Subgrid -->
          <div class="home-collections-subgrid-3">
            <article class="home-col-subcard">
              <img src="/images/figma_col_new.png" alt="New Designs Jewellery Collection" class="home-col-subcard-img" loading="lazy">
              <div class="home-col-subcard-overlay">
                <h3 class="home-col-subcard-title">New Designs</h3>
                <p class="home-col-subcard-desc">Latest CAD additions and fresh silhouettes from our R&amp;D studio.</p>
                <a href="#/collections?id=new-designs" class="btn-col-subcard-white">Explore Collection</a>
              </div>
            </article>

            <article class="home-col-subcard">
              <img src="/images/figma_col_mens.png" alt="Men's Gold Jewellery Collection" class="home-col-subcard-img" loading="lazy">
              <div class="home-col-subcard-overlay">
                <h3 class="home-col-subcard-title">Men's Collection</h3>
                <p class="home-col-subcard-desc">Structured bands, signets, and solid-link gold ornaments.</p>
                <a href="#/collections?id=mens-collection" class="btn-col-subcard-white">Explore Collection</a>
              </div>
            </article>

            <article class="home-col-subcard home-col-subcard-wide">
              <img src="/images/col_name_jewellery_clean.jpg" alt="Custom Name Jewellery Collection" class="home-col-subcard-img" style="object-position: right center;" loading="lazy">
              <div class="home-col-subcard-overlay home-col-subcard-overlay-left">
                <h3 class="home-col-subcard-title">Name Jewellery</h3>
                <p class="home-col-subcard-desc">Bespoke typographic and custom CAD monogram gold manufacture.</p>
                <a href="#/collections?id=name-jewellery-collection" class="btn-col-subcard-white">Explore Collection</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 08 INVESTOR RELATIONS (Dark Section) -->
      <section class="home-investor-section" id="investor-relations" aria-label="Investor Relations">
        <div class="container">
          <div class="home-investor-card">
            <div class="home-investor-header">
              <div class="eyebrow-figma">
                <span class="orange-dot" aria-hidden="true"></span>
                <span>Investor Relations</span>
              </div>
              <h2 class="home-investor-title">
                <span class="gold-text">AJC Jewel</span> Manufacturers Limited
              </h2>
              <div class="home-investor-subtitle">
                PUBLIC LISTED COMPANY
              </div>
              <p class="home-investor-desc">
                Corporate information, financial reporting, shareholder resources and official market disclosures
              </p>
              <div class="home-investor-ctas">
                <a href="#/investors" class="btn-investor-white">
                  Learn More
                </a>
                <a href="#/enquiry" class="btn-investor-dark">
                  Start a Business Enquiry
                </a>
              </div>
            </div>

            <!-- 2-Column Investor Grid: Market Snapshot + 4 Tiles -->
            <div class="home-investor-grid">
              <!-- Left: Market Snapshot Card -->
              <div class="home-market-tile">
                <div>
                  <div class="home-market-tile-top">
                    <div style="font-size: 0.8rem; color: #8A8A8A;">Market snapshot</div>
                    <span class="home-market-status-pill">Market open</span>
                  </div>
                  <div style="font-size: 0.84rem; color: #A0A0A0; margin-bottom: 4px;">
                    <strong style="color: #FFFFFF; font-size: 1rem;">AJC</strong> <span style="margin-left: 6px; font-size: 0.76rem;">NSE</span>
                  </div>
                  <div class="home-market-price-row">
                    <span class="home-market-price">1,224.80</span>
                    <span class="home-market-delta">-7.50(-60%)</span>
                  </div>
                  <!-- Simulated Red Sparkline Chart -->
                  <svg class="home-market-chart-svg" viewBox="0 0 320 90" fill="none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.25"/>
                        <stop offset="100%" stop-color="#EF4444" stop-opacity="0.0"/>
                      </linearGradient>
                    </defs>
                    <path d="M 0,35 Q 20,40 35,28 T 70,55 T 105,42 T 140,65 T 175,50 T 210,68 T 245,60 T 280,72 T 320,68 L 320,90 L 0,90 Z" fill="url(#chartGrad)"/>
                    <path d="M 0,35 Q 20,40 35,28 T 70,55 T 105,42 T 140,65 T 175,50 T 210,68 T 245,60 T 280,72 T 320,68" stroke="#EF4444" stroke-width="2" fill="none"/>
                  </svg>
                </div>
                <div class="home-market-tile-bottom">
                  <span>market data delayed by 15 mins</span>
                  <span>Demo data</span>
                  <span>Source: NSE</span>
                </div>
              </div>

              <!-- Right: 2x2 Tiles Grid -->
              <div class="home-investor-tiles-grid">
                <a href="#/investors?section=ipo-listing" class="home-investor-item-card">
                  <div class="home-investor-item-top">
                    <span>#</span>
                    <span>&nearr;</span>
                  </div>
                  <div>
                    <h4 class="home-investor-item-title">IPO &amp; Listing</h4>
                    <p class="home-investor-item-desc">Issue Documents, Listing details and Announcements.</p>
                  </div>
                </a>

                <a href="#/investors?section=financials" class="home-investor-item-card">
                  <div class="home-investor-item-top">
                    <span>#</span>
                    <span>&nearr;</span>
                  </div>
                  <div>
                    <h4 class="home-investor-item-title">Financial Information</h4>
                    <p class="home-investor-item-desc">Quarterly results, annual reports and presentations.</p>
                  </div>
                </a>

                <a href="#/investors?section=shareholding" class="home-investor-item-card">
                  <div class="home-investor-item-top">
                    <span>#</span>
                    <span>&nearr;</span>
                  </div>
                  <div>
                    <h4 class="home-investor-item-title">Shareholder Information</h4>
                    <p class="home-investor-item-desc">Issue Documents, Listing details and Announcements.</p>
                  </div>
                </a>

                <a href="#/investors?section=governance" class="home-investor-item-card">
                  <div class="home-investor-item-top">
                    <span>#</span>
                    <span>&nearr;</span>
                  </div>
                  <div>
                    <h4 class="home-investor-item-title">Corporate Governance</h4>
                    <p class="home-investor-item-desc">Board of Directors, policies and committee details</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 07 OUR JOURNEY TIMELINE (Figma #188:37847 - Matching Screenshot 1) -->
      <section class="home-journey-section" id="our-story" aria-label="Company Heritage and Journey">
        <div class="container">
          <div class="home-journey-header">
            <div class="eyebrow-figma light">
              <span class="orange-dot" aria-hidden="true"></span>
              <span>Our Heritage</span>
            </div>
            <h2 class="home-journey-title">
              Our <span class="serif-gold-accent">Journey</span>
            </h2>
          </div>

          <!-- 2x2 Grid Milestones Layout -->
          <div class="home-journey-cascade">
            <!-- Milestone 1: 1999 -->
            <div class="home-journey-step step-1">
              <div class="home-journey-photo-frame">
                <img src="/images/journey_milestone.png" alt="Retail Beginnings 1999 - Founder" loading="lazy">
              </div>
              <div class="home-journey-info">
                <div class="home-journey-step-label">Retail Beginnings</div>
                <div class="home-journey-year">1999</div>
                <p class="home-journey-step-desc">
                  Founder Mr. Kunhimohamed Perinkadakkad started a small jewellery retail store at Vengara, Malappuram, Kerala.
                </p>
              </div>
            </div>

            <!-- Milestone 2: 2014 -->
            <div class="home-journey-step step-2">
              <div class="home-journey-photo-frame">
                <img src="/images/journey_milestone.png" alt="Entry into Manufacturing 2014" loading="lazy">
              </div>
              <div class="home-journey-info">
                <div class="home-journey-step-label">Entry into Manufacturing</div>
                <div class="home-journey-year">2014</div>
                <p class="home-journey-step-desc">
                  Founder Mr. Kunhimohamed Perinkadakkad and his son Ashraf Peringadakkad entered gold jewellery manufacturing by setting up Vismaya Gold at Iringalloor.
                </p>
              </div>
            </div>

            <!-- Milestone 3: 2018 -->
            <div class="home-journey-step step-3">
              <div class="home-journey-photo-frame">
                <img src="/images/journey_milestone.png" alt="AJC Jewel Manufacturers Limited 2018" loading="lazy">
              </div>
              <div class="home-journey-info">
                <div class="home-journey-step-label">AJC Jewel Manufacturers Limited</div>
                <div class="home-journey-year">2018</div>
                <p class="home-journey-step-desc">
                  The business expanded and professionalized as AJC Jewel Manufacturers Limited, establishing modern machinery and equipment in a 15,000 sq ft facility at Inkel Industrial Park, Malappuram.
                </p>
              </div>
            </div>

            <!-- Milestone 4: 2022 -->
            <div class="home-journey-step step-4">
              <div class="home-journey-photo-frame">
                <img src="/images/journey_milestone.png" alt="R&D and Design Capabilities 2022" loading="lazy">
              </div>
              <div class="home-journey-info">
                <div class="home-journey-step-label">R&amp;D and Design Capabilities</div>
                <div class="home-journey-year">2022</div>
                <p class="home-journey-step-desc">
                  AJC developed specialized in-house R&amp;D and design capabilities, expanding its contemporary jewellery manufacturing offering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 08 WHY AJC LIGHT SECTION (Figma #188:37893 - Matching Screenshot 2) -->
      <section class="home-why-ajc-light" id="why-ajc" aria-label="Why Choose AJC">
        <div class="container">
          <div class="home-why-header">
            <div class="eyebrow-figma light">
              <span class="orange-dot" aria-hidden="true"></span>
              <span>Why AJC?</span>
            </div>
            <h2 class="home-why-title">
              Manufacturing Built for <span class="serif-gold-accent">B2B Jewellery Supply</span>
            </h2>
            <p class="home-why-lead">
              Grounded strictly in verified operational infrastructure and capabilities. We provide commercial retailers with dependable manufacturing scale, metallurgical precision, and disciplined delivery.
            </p>
          </div>

          <!-- 2x2 Grid of 4 Light Cards -->
          <div class="home-why-cards-grid">
            <div class="home-why-card">
              <div class="home-why-metric">15,000 sq ft</div>
              <h3 class="home-why-card-title">Manufacturing Facility</h3>
              <p class="home-why-card-text">
                Dedicated manufacturing premises at <strong>Inkel Industrial Park, Malappuram</strong>, housing production machinery and benches.
              </p>
            </div>

            <div class="home-why-card">
              <div class="home-why-metric">~100</div>
              <h3 class="home-why-card-title">Skilled Workforce</h3>
              <p class="home-why-card-text">
                Skilled workforce supporting jewellery manufacturing, CAD development, and related production activities.
              </p>
            </div>

            <div class="home-why-card">
              <div class="home-why-metric">In-house</div>
              <h3 class="home-why-card-title">Design &amp; CAD Studio</h3>
              <p class="home-why-card-text">
                In-house design and CAD capabilities supporting product development, proprietary lines, and client specifications.
              </p>
            </div>

            <div class="home-why-card">
              <div class="home-why-metric">Multi-stage</div>
              <h3 class="home-why-card-title">Quality Protocol</h3>
              <p class="home-why-card-text">
                Quality inspection throughout the manufacturing process from wax check to final polish.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 09 LOOKING FOR A JEWELLERY MANUFACTURING PARTNER??? CTA MOSAIC (Figma #188:37929 - Matching Screenshot 2) -->
      <section class="home-cta-mosaic-section" id="commercial-cta" aria-label="Manufacturing Partner Call to Action">
        <div class="container">
          <div class="home-cta-mosaic-container">
            <!-- Left Column: Tall rounded card (Model with heart necklace) -->
            <div class="mosaic-col mosaic-col-left">
              <div class="mosaic-card-wrap tall-left">
                <img src="/images/cta_mosaic_left.png" alt="Fine jewellery collection necklace" loading="lazy">
                <div class="mosaic-card-action">
                  <a href="#/collections" class="btn-mosaic-pill">Discover Collections</a>
                  <a href="#/collections" class="btn-mosaic-circle" aria-label="View collections">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Center Column: 2 stacked cards -->
            <div class="mosaic-col">
              <div class="mosaic-card-wrap mid-card">
                <img src="/images/cta_mosaic_top.png" style="object-position: center 15%;" alt="Emerald and diamond statement necklace" loading="lazy">
                <div class="mosaic-card-action">
                  <a href="#/collections" class="btn-mosaic-pill">Discover Collections</a>
                  <a href="#/collections" class="btn-mosaic-circle" aria-label="View collections">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>

              <div class="mosaic-card-wrap mid-card">
                <img src="/images/cta_mosaic_bot.png" alt="Diamond butterfly ring" loading="lazy">
                <div class="mosaic-card-action">
                  <a href="#/collections" class="btn-mosaic-pill">Discover Collections</a>
                  <a href="#/collections" class="btn-mosaic-circle" aria-label="View collections">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Right Column: Text Block + Tall Card -->
            <div class="mosaic-col">
              <div class="mosaic-text-block">
                <h2 class="mosaic-headline">
                  Looking for a Jewellery <span class="mosaic-gold-bold">Manufacturing partner???</span>
                </h2>
                <p class="mosaic-subtext">
                  Discuss wholesale sourcing, custom jewellery or manufacturing requirements with AJC.
                </p>
                <div class="mosaic-btn-row">
                  <a href="#/collections" class="btn-mosaic-gold">
                    Discover Collections
                  </a>
                  <a href="#/contact" class="btn-mosaic-outline">
                    Contact Sales
                  </a>
                </div>
              </div>

              <div class="mosaic-card-wrap tall-right">
                <img src="/FigmaImages/image_20.jpg" alt="Two hands wearing fine gold rings" loading="lazy">
                <div class="mosaic-card-action">
                  <a href="#/collections" class="btn-mosaic-pill">Discover Collections</a>
                  <a href="#/collections" class="btn-mosaic-circle" aria-label="View collections">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 12 LET'S DISCUSS YOUR JEWELLERY REQUIREMENT (Inline B2B Enquiry + Editorial Visual) -->
      <section class="home-enquiry-section" id="home-enquiry" aria-label="Business Enquiry">
        <div class="container">
          <div class="home-enquiry-header">
            <div class="eyebrow-figma light" style="justify-content: center;">
              <span class="orange-dot" aria-hidden="true"></span>
              <span>Commercial Sourcing Desk</span>
            </div>
            <h2 class="home-section-title-dark">
              Let's Discuss your <span class="serif-gold-accent">Jewellery Requirement</span>
            </h2>
            <p class="home-enquiry-subtitle">
              Connect with our wholesale and manufacturing desk to discuss custom orders, catalog sourcing, or B2B partnerships.
            </p>
          </div>

          <div class="home-enquiry-grid">
            <!-- Left Column: B2B Enquiry Form -->
            <div class="home-enquiry-form-card">
              <div id="home-enquiry-form-wrap">
                <form id="home-b2b-enquiry-form" novalidate>
                  <div class="home-enq-fields">
                    <div class="home-enq-field full">
                      <label for="home-enq-type">Select Inquiry Type <span class="req">*</span></label>
                      <select id="home-enq-type" required>
                        <option value="">Choose enquiry purpose</option>
                        <option value="wholesale">Bulk Wholesale Sourcing</option>
                        <option value="custom">Custom Jewellery Manufacturing / CAD Brief</option>
                        <option value="retail">Retail Counter Supply Agreement</option>
                        <option value="corporate">Corporate / Institutional Sourcing</option>
                      </select>
                      <span class="home-enq-err" id="err-home-enq-type"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-company">Company / Business Name <span class="req">*</span></label>
                      <input type="text" id="home-enq-company" placeholder="e.g. Malabar Gold Retailers" required>
                      <span class="home-enq-err" id="err-home-enq-company"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-name">Contact Person Name <span class="req">*</span></label>
                      <input type="text" id="home-enq-name" placeholder="e.g. Rajesh Nair" required>
                      <span class="home-enq-err" id="err-home-enq-name"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-email">Email Address <span class="req">*</span></label>
                      <input type="email" id="home-enq-email" placeholder="business@company.com" required>
                      <span class="home-enq-err" id="err-home-enq-email"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-phone">Phone / WhatsApp Number <span class="req">*</span></label>
                      <input type="tel" id="home-enq-phone" placeholder="+91 98460 12345" required>
                      <span class="home-enq-err" id="err-home-enq-phone"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-city">City / State <span class="req">*</span></label>
                      <input type="text" id="home-enq-city" placeholder="e.g. Kochi, Kerala" required>
                      <span class="home-enq-err" id="err-home-enq-city"></span>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-volume">Estimated Quantity / Order Volume</label>
                      <select id="home-enq-volume">
                        <option value="sample">Trial / Sample Lot</option>
                        <option value="50-200">50 - 200 Pieces</option>
                        <option value="200-500">200 - 500 Pieces</option>
                        <option value="500+">500+ Pieces (Wholesale)</option>
                      </select>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-category">Jewellery Category</label>
                      <select id="home-enq-category">
                        <option value="all">Multiple Categories</option>
                        <option value="rings">Rings</option>
                        <option value="earrings">Earrings</option>
                        <option value="necklaces">Necklaces</option>
                        <option value="bracelets">Bracelets</option>
                        <option value="bangles">Bangles</option>
                        <option value="anklets">Anklets</option>
                        <option value="nose-pins">Nose Pins</option>
                        <option value="name-jewellery">Name Jewellery</option>
                      </select>
                    </div>

                    <div class="home-enq-field">
                      <label for="home-enq-metal">Metal &amp; Purity Preference</label>
                      <select id="home-enq-metal">
                        <option value="22k-yellow">22K Yellow Gold (916)</option>
                        <option value="18k-yellow">18K Yellow Gold (750)</option>
                        <option value="18k-rose">18K Rose Gold</option>
                        <option value="18k-white">18K White Gold</option>
                        <option value="custom">Custom Specification</option>
                      </select>
                    </div>

                    <div class="home-enq-field full">
                      <label for="home-enq-details">Requirement / Project Details <span class="req">*</span></label>
                      <textarea id="home-enq-details" rows="3" placeholder="Share weight targets, design references, custom CAD requirements, or delivery schedule..." required></textarea>
                      <span class="home-enq-err" id="err-home-enq-details"></span>
                    </div>

                    <div class="home-enq-checks full">
                      <label class="home-enq-check-item">
                        <input type="checkbox" id="home-enq-nda">
                        <span>I require an NDA / confidentiality agreement for proprietary CAD designs</span>
                      </label>
                      <label class="home-enq-check-item">
                        <input type="checkbox" id="home-enq-confirm" checked>
                        <span>I confirm this is a commercial B2B / wholesale business enquiry</span>
                      </label>
                    </div>

                    <div class="home-enq-submit-wrap full">
                      <button type="submit" class="btn-home-enq-submit">
                        Submit B2B Enquiry &rarr;
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div id="home-enquiry-success" style="display: none;" class="home-enquiry-success-box">
                <div class="home-enq-success-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span class="mono-tag" style="color: #2D6A3E;">ENQUIRY TRANSMITTED</span>
                <h3>Trade Enquiry Received</h3>
                <p>
                  Thank you for connecting with AJC Jewel Manufacturers Limited. Reference ID:
                  <strong id="home-enq-ref-id">AJC-B2B-90412</strong>. Our production desk will respond within 1 business day.
                </p>
                <button type="button" id="home-enq-reset-btn" class="btn-view-all-pill">
                  Submit Another Enquiry
                </button>
              </div>
            </div>

            <!-- Right Column: Editorial Photo Card -->
            <div class="home-enquiry-editorial-card">
              <img src="/images/home_enquiry_editorial.jpg" alt="Indian fine gold jewellery craftsmanship — From Concept to Creation" loading="lazy">
              <div class="home-enquiry-editorial-overlay">
                <h3>From Concept<br>to Creation</h3>
                <p>
                  Partner with AJC's in-house CAD studio and 15,000 sq ft Malappuram facility for bespoke wholesale collections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupHomeInteractions() {
  const heroSlideData = [
    {
      headline: "A Manufacturing Partner for Your Next Collection.",
      desc: "Looking for a jewellery manufacturing partner? Connect with AJC to discuss your product range and business requirements.",
      primaryText: "Start a Business Enquiry",
      primaryHref: "#/enquiry",
      secondaryText: "Contact AJC",
      secondaryHref: "#/contact"
    },
    {
      headline: "Precision in Every Process. Craftsmanship in Every Detail.",
      desc: "AJC Jewel Manufacturers Limited is a jewellery manufacturer and B2B supplier based in Malappuram, Kerala, combining in-house CAD, modern manufacturing and skilled craftsmanship.",
      primaryText: "Discuss Your Requirements",
      primaryHref: "#/enquiry",
      secondaryText: "Explore Our Manufacturing",
      secondaryHref: "#/manufacturing"
    },
    {
      headline: "From Design to Detail. Precision in Every Stage.",
      desc: "Discover AJC's in-house CAD capabilities, modern manufacturing facility and skilled craftsmanship behind its jewellery production.",
      primaryText: "Start a Business Enquiry",
      primaryHref: "#/enquiry",
      secondaryText: "Contact AJC",
      secondaryHref: "#/contact"
    }
  ];

  let currentSlide = 0;
  let autoplayTimer = null;
  const slideEls = document.querySelectorAll('.figma-hero-slide');

  const indicatorEls = document.querySelectorAll('.figma-hero-indicator-bar');
  const headlineEl = document.getElementById('hero-headline');
  const descEl = document.getElementById('hero-desc');
  const primaryCtaEl = document.getElementById('hero-primary-cta');
  const secondaryCtaEl = document.getElementById('hero-secondary-cta');
  const heroSection = document.getElementById('hero-carousel');

  function setSlide(idx) {
    if (idx < 0) idx = heroSlideData.length - 1;
    if (idx >= heroSlideData.length) idx = 0;
    currentSlide = idx;

    // Update background slides
    slideEls.forEach((slide, i) => {
      if (i === idx) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update indicators
    indicatorEls.forEach((btn, i) => {
      const isActive = i === idx;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Update text with soft transition
    if (headlineEl && descEl) {
      headlineEl.style.opacity = '0';
      descEl.style.opacity = '0';
      setTimeout(() => {
        headlineEl.textContent = heroSlideData[idx].headline;
        descEl.textContent = heroSlideData[idx].desc;
        if (primaryCtaEl) {
          primaryCtaEl.textContent = heroSlideData[idx].primaryText;
          primaryCtaEl.setAttribute('href', heroSlideData[idx].primaryHref);
        }
        if (secondaryCtaEl) {
          secondaryCtaEl.textContent = heroSlideData[idx].secondaryText;
          secondaryCtaEl.setAttribute('href', heroSlideData[idx].secondaryHref);
        }
        headlineEl.style.opacity = '1';
        descEl.style.opacity = '1';
      }, 200);
    }
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      setSlide((currentSlide + 1) % heroSlideData.length);
    }, 5500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  // Bind indicators
  indicatorEls.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setSlide(idx);
      startAutoplay(); // Reset timer on manual interaction
    });
  });

  // Pause autoplay on mouse enter, resume on leave
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopAutoplay);
    heroSection.addEventListener('mouseleave', startAutoplay);

    // Touch swipe support for mobile
    let touchStartX = 0;
    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSection.addEventListener('touchend', (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diffX) > 40) {
        if (diffX < 0) {
          setSlide(currentSlide + 1);
        } else {
          setSlide(currentSlide - 1);
        }
        startAutoplay();
      }
    }, { passive: true });
  }

  // Page visibility awareness
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  startAutoplay();

  // Hero market pill — simulated demo data rotation
  setupMarketPillDemo();

  // At a Glance — manufacturing credibility marquee
  setupAtAGlanceCarousel();

  // Category Cards — whole card click & keyboard navigation
  document.querySelectorAll('.figma-category-card').forEach(card => {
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

  // Product Cards — open quick-view dialog on click (preserving direct Enquire button)
  document.querySelectorAll('.home-product-card-ref').forEach(card => {
    const triggerDialog = () => {
      openProductDialog({
        id: card.getAttribute('data-product-id'),
        name: card.getAttribute('data-product-name'),
        category: card.getAttribute('data-product-category'),
        image: card.getAttribute('data-product-img')
      });
    };

    card.addEventListener('click', (e) => {
      if (!e.target.closest('[data-prevent-card-nav]') && !e.target.closest('.btn-pdt-enquire')) {
        e.preventDefault();
        triggerDialog();
      }
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        triggerDialog();
      }
    });
  });

  // Inline Home B2B Enquiry Form
  const homeForm = document.getElementById('home-b2b-enquiry-form');
  const homeFormWrap = document.getElementById('home-enquiry-form-wrap');
  const homeSuccess = document.getElementById('home-enquiry-success');
  const homeRefId = document.getElementById('home-enq-ref-id');
  const homeResetBtn = document.getElementById('home-enq-reset-btn');

  homeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const requiredIds = [
      { id: 'home-enq-type', err: 'err-home-enq-type', msg: 'Please select an inquiry type.' },
      { id: 'home-enq-company', err: 'err-home-enq-company', msg: 'Please enter your business name.' },
      { id: 'home-enq-name', err: 'err-home-enq-name', msg: 'Please enter a contact name.' },
      { id: 'home-enq-email', err: 'err-home-enq-email', msg: 'Please enter a valid business email.' },
      { id: 'home-enq-phone', err: 'err-home-enq-phone', msg: 'Please enter a contact phone number.' },
      { id: 'home-enq-city', err: 'err-home-enq-city', msg: 'Please enter your city and state.' },
      { id: 'home-enq-details', err: 'err-home-enq-details', msg: 'Please describe your requirement.' }
    ];

    let valid = true;
    requiredIds.forEach(item => {
      const input = document.getElementById(item.id);
      const errEl = document.getElementById(item.err);
      const val = input ? input.value.trim() : '';
      const isEmailBad = item.id === 'home-enq-email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!val || isEmailBad) {
        valid = false;
        if (errEl) errEl.textContent = item.msg;
        input?.classList.add('input-error');
      } else {
        if (errEl) errEl.textContent = '';
        input?.classList.remove('input-error');
      }
    });

    if (!valid) return;

    if (homeRefId) {
      homeRefId.textContent = `AJC-B2B-${Math.floor(10000 + Math.random() * 89999)}`;
    }
    if (homeFormWrap && homeSuccess) {
      homeFormWrap.style.display = 'none';
      homeSuccess.style.display = 'flex';
    }
  });

  homeResetBtn?.addEventListener('click', () => {
    homeForm?.reset();
    if (homeFormWrap && homeSuccess) {
      homeSuccess.style.display = 'none';
      homeFormWrap.style.display = 'block';
    }
  });
}

