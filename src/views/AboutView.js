/**
 * About Us View - AJC Jewel Manufacturers Limited
 * Matches the attached Figma design for the About AJC page:
 * 01. Full-bleed dark "Who We Are" editorial hero with executive team imagery
 * 02. Company Overview ("Built on Jewellery Making Experience") + 3 metric cards + showroom photo
 * 03. Our Journey ("From Retail Beginnings to Manufacturing") 3+1 bento timeline
 * 04. Core Principles ("The People Behind AJC") staggered 2-column leadership showcase
 * 05. What Guides Us ("The Principles Behind Our Work") CTAs + 4-column values grid
 */

export function renderAboutView() {
  return `
    <div class="page-about-editorial">

      <!-- 01. HERO SECTION: WHO WE ARE -->
      <section class="about-ed-hero">
        <div class="about-ed-hero-bg" style="background-image: url('/images/about_hero_team.jpg');"></div>
        <div class="about-ed-hero-scrim"></div>
        <div class="about-ed-hero-bottom-fade"></div>

        <div class="container about-ed-hero-container">
          <div class="about-ed-hero-content">
            <h1 class="about-ed-hero-title">Who We Are</h1>
            <p class="about-ed-hero-subtitle">
              AJC Jewel Manufacturers Limited is a jewellery manufacturer and wholesale partner based in Malappuram, Kerala. We bring together jewellery-making expertise, in-house design capabilities and modern manufacturing equipment to serve jewellery businesses.
            </p>
            <div class="about-ed-hero-actions">
              <a href="#/enquiry" class="about-ed-hero-btn">Discuss Your Requirements</a>
            </div>
            <div class="about-ed-hero-meta">
              <span class="about-ed-meta-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <path d="M9 22v-4h6v4"></path>
                  <path d="M8 6h.01"></path>
                  <path d="M16 6h.01"></path>
                  <path d="M12 6h.01"></path>
                  <path d="M12 10h.01"></path>
                  <path d="M12 14h.01"></path>
                  <path d="M16 10h.01"></path>
                  <path d="M16 14h.01"></path>
                  <path d="M8 10h.01"></path>
                  <path d="M8 14h.01"></path>
                </svg>
              </span>
              <div class="about-ed-meta-text">
                <div class="about-ed-meta-company">AJC Jewel Manufacturers Limited</div>
                <div class="about-ed-meta-sub">
                  Public Company &middot; <a href="#/investors" class="about-ed-meta-link">Investor relations &rarr;</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 02. COMPANY OVERVIEW: BUILT ON JEWELLERY MAKING EXPERIENCE -->
      <section class="about-ed-section about-ed-overview">
        <div class="container">
          <div class="about-ed-overview-grid">
            <div class="about-ed-overview-copy">
              <div class="about-ed-eyebrow">
                <span class="about-ed-dot"></span>
                <span>Company Overview</span>
              </div>
              <h2 class="about-ed-heading">
                Built on Jewellery<br>
                <span class="serif-gold-accent">Making Experience</span>
              </h2>
              <p class="about-ed-body">
                AJC Jewel Manufacturers Limited has grown from a jewellery retail business in Vengara, Kerala, into a jewellery manufacturing enterprise. Today, the company combines design capabilities, manufacturing equipment and skilled craftsmanship to serve the jewellery trade.
              </p>
              <p class="about-ed-body">
                Located within Inkel Greens Educity at Inkel Industrial Park, Malappuram, our facility houses CAD modeling studios, automated waxing stations, vacuum casting machines, and hand finishing benches operating under documented quality protocols.
              </p>

              <div class="about-ed-metrics">
                <div class="about-ed-metric-card">
                  <div class="about-ed-metric-val">15,000 sq ft</div>
                  <div class="about-ed-metric-label">Manufacturing facility</div>
                </div>
                <div class="about-ed-metric-card">
                  <div class="about-ed-metric-val">~100</div>
                  <div class="about-ed-metric-label">Skilled Employees</div>
                </div>
                <div class="about-ed-metric-card">
                  <div class="about-ed-metric-val">Since 1999</div>
                  <div class="about-ed-metric-label">Root Heritage</div>
                </div>
              </div>
            </div>

            <div class="about-ed-overview-media">
              <div class="about-ed-showroom-frame">
                <img src="/images/about_showroom.jpg" alt="AJC Jewel Manufacturers Limited luxury showroom interior" loading="lazy">
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 03. OUR JOURNEY: FROM RETAIL BEGINNINGS TO MANUFACTURING -->
      <section class="about-ed-section about-ed-journey" id="story">
        <div class="container">
          <div class="about-ed-header-block">
            <div class="about-ed-eyebrow">
              <span class="about-ed-dot"></span>
              <span>Our Journey</span>
            </div>
            <h2 class="about-ed-heading">
              From Retail Beginnings<br>
              <span class="serif-gold-accent">to Manufacturing</span>
            </h2>
            <p class="about-ed-sub">
              AJC&rsquo;s story reflects a gradual expansion from jewellery retail into manufacturing, supported by investment in facilities, equipment and design capabilities.
            </p>
          </div>

          <div class="about-ed-journey-grid">
            <article class="about-ed-journey-card">
              <div class="about-ed-journey-year">1999</div>
              <h3 class="about-ed-journey-title">Where It Began</h3>
              <p class="about-ed-journey-desc">
                Mr. Kunhimohamed Perinkadakkad started a small jewellery retail store in Vengara, Malappuram, Kerala.
              </p>
            </article>

            <article class="about-ed-journey-card">
              <div class="about-ed-journey-year">2014</div>
              <h3 class="about-ed-journey-title">Entering Manufacturing</h3>
              <p class="about-ed-journey-desc">
                Mr. Kunhimohamed and his son Ashraf started Vismaya Gold in Iringalloor.
              </p>
            </article>

            <article class="about-ed-journey-card">
              <div class="about-ed-journey-year">2018</div>
              <h3 class="about-ed-journey-title">AJC Jewel Manufacturers Limited</h3>
              <p class="about-ed-journey-desc">
                AJC Jewel Manufacturers expanded with modern machinery in a 15,000 sq ft facility in Malappuram.
              </p>
            </article>

            <article class="about-ed-journey-card about-ed-journey-card-wide">
              <div class="about-ed-journey-year">2022</div>
              <h3 class="about-ed-journey-title">Developing Design Capabilities</h3>
              <p class="about-ed-journey-desc">
                AJC expanded its R&amp;D and design capabilities, strengthening its ability to develop jewellery designs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 04. CORE PRINCIPLES / LEADERSHIP: THE PEOPLE BEHIND AJC -->
      <section class="about-ed-section about-ed-leadership" id="leadership">
        <div class="container">
          <div class="about-ed-header-block">
            <div class="about-ed-eyebrow">
              <span class="about-ed-dot"></span>
              <span>Core Principles</span>
            </div>
            <h2 class="about-ed-heading">
              The People <span class="serif-gold-accent">Behind AJC</span>
            </h2>
            <p class="about-ed-sub">
              AJC&rsquo;s journey has been shaped by the people who established the business and helped develop its manufacturing operations.
            </p>
          </div>

          <div class="about-ed-leaders-stagger">
            <!-- Founder (Left) -->
            <article class="about-ed-leader-card">
              <div class="about-ed-leader-visual">
                <div class="about-ed-leader-tag">
                  <div class="about-ed-leader-tag-name">Mr. Kunhimohamed<br>Perinkadakkad</div>
                  <div class="about-ed-leader-tag-role">Founder</div>
                </div>
                <img
                  src="/images/figma_downloaded/img_9109.png"
                  alt="Mr. Kunhimohamed Perinkadakkad, Founder of AJC Jewel Manufacturers Limited"
                  class="about-ed-leader-img about-ed-leader-img-founder"
                  loading="lazy"
                >
              </div>
              <div class="about-ed-leader-info">
                <h3 class="about-ed-leader-name">Mr. Kunhimohamed<br>Perinkadakkad</h3>
                <p class="about-ed-leader-bio">
                  Founded the original jewellery retail business in Vengara in 1999, establishing the roots from which the business later expanded into manufacturing.
                </p>
              </div>
            </article>

            <!-- Co-founder (Right, Staggered Lower) -->
            <article class="about-ed-leader-card about-ed-leader-card-offset">
              <div class="about-ed-leader-visual">
                <div class="about-ed-leader-tag">
                  <div class="about-ed-leader-tag-name">Mr. Ashraf<br>Peringadakkat</div>
                  <div class="about-ed-leader-tag-role">Co-founder</div>
                </div>
                <img
                  src="/images/about_ashraf.jpg"
                  alt="Mr. Ashraf Peringadakkat, Co-founder of AJC Jewel Manufacturers Limited"
                  class="about-ed-leader-img about-ed-leader-img-cofounder"
                  loading="lazy"
                >
              </div>
              <div class="about-ed-leader-info">
                <h3 class="about-ed-leader-name">Mr. Ashraf<br>Peringadakkat</h3>
                <p class="about-ed-leader-bio">
                  Joined his father in the move into gold jewellery manufacturing in 2014, helping develop the business beyond its retail beginnings.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 05. WHAT GUIDES US: THE PRINCIPLES BEHIND OUR WORK -->
      <section class="about-ed-section about-ed-principles" id="values">
        <div class="container">
          <div class="about-ed-header-block">
            <div class="about-ed-eyebrow">
              <span class="about-ed-dot"></span>
              <span>What Guides Us</span>
            </div>
            <h2 class="about-ed-heading">
              The Principles <span class="serif-gold-accent">Behind Our Work</span>
            </h2>
            <p class="about-ed-sub">
              The way AJC develops its manufacturing business is shaped by its experience in jewellery, its investment in design and production capabilities, and its relationships with the trade.
            </p>
            <div class="about-ed-principles-actions">
              <a href="#/manufacturing?tab=process" class="about-ed-btn-primary">See 7-Stage Process</a>
              <a href="#/enquiry" class="about-ed-btn-secondary">Start an Enquiry</a>
            </div>
          </div>

          <div class="about-ed-values-grid">
            <article class="about-ed-value-card">
              <div class="about-ed-value-num">Value 01</div>
              <h3 class="about-ed-value-title">Manufacturing Focus</h3>
              <p class="about-ed-value-desc">
                We continue to develop the facilities, equipment and capabilities that support our jewellery manufacturing operations.
              </p>
            </article>

            <article class="about-ed-value-card">
              <div class="about-ed-value-num">Value 02</div>
              <h3 class="about-ed-value-title">Craftsmanship</h3>
              <p class="about-ed-value-desc">
                Skilled jewellery making work remains an important part of the journey from a design concept to a finished piece.
              </p>
            </article>

            <article class="about-ed-value-card">
              <div class="about-ed-value-num">Value 03</div>
              <h3 class="about-ed-value-title">Business Partnerships</h3>
              <p class="about-ed-value-desc">
                We aim to understand the needs of jewellery businesses and build working relationships around their product and sourcing requirements.
              </p>
            </article>

            <article class="about-ed-value-card">
              <div class="about-ed-value-num">Value 04</div>
              <h3 class="about-ed-value-title">Responsible Corporate Conduct</h3>
              <p class="about-ed-value-desc">
                As a publicly listed company, AJC&rsquo;s corporate information and governance disclosures are available through its Investor Relations section.
              </p>
            </article>
          </div>
        </div>
      </section>

    </div>
  `;
}

export function initAboutView() {
  // Support hash anchors like #/about#story or smooth scroll if query section is provided
  const hash = window.location.hash;
  if (hash.includes("section=")) {
    const match = hash.match(/section=([a-z]+)/i);
    if (match && match[1]) {
      const target = document.getElementById(match[1]);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 80);
      }
    }
  }
}
