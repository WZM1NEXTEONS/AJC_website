/**
 * Manufacturing View - AJC Jewel Manufacturers Limited
 * Light Editorial Architecture matching the uploaded Figma designs across
 * Overview, Design & CAD, Manufacturing Process, Custom Jewellery,
 * Craftsmanship & Quality, and Facilities & Infrastructure.
 */

import { COMPANY_INFO } from '../data/content.js';

const MFG_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'cad', label: 'Design & CAD' },
  { id: 'process', label: 'Manufacturing Process' },
  { id: 'custom', label: 'Custom Jewellery' },
  { id: 'craftsmanship', label: 'Craftsmanship & Quality' },
  { id: 'facilities', label: 'Facilities & Infrastructure' }
];

const PROCESS_STAGES = [
  {
    step: '01',
    overviewTitle: 'Design & CAD Modeling',
    processTitle: 'Design & CAD Preparation',
    summary: 'Digital conceptualization through our in-house design and CAD team.',
    detail: 'Our in-house design team translates commercial jewellery requirements into precision 3D CAD files. R&D modeling optimizes metal weight, stone tolerances, and structural integrity before committing to production.',
    image: '/images/mfg_stage1_cad.jpg',
    layout: 'full'
  },
  {
    step: '02',
    overviewTitle: 'Waxing & Tree Assembly',
    processTitle: 'Waxing & Tree Assembly',
    summary: 'High-resolution 3D wax printing and micro-spruing.',
    detail: 'CAD models are rendered into ultra-fine wax replicas using high-resolution printers. Experienced technicians mount patterns onto central wax sprues with calibrated angles to guarantee uniform metal flow during casting.',
    image: '/images/mfg_stage2_wax.jpg',
    layout: 'left'
  },
  {
    step: '03',
    overviewTitle: 'Vacuum Investment Casting',
    processTitle: 'Vacuum Investment Casting',
    summary: 'Induction melting and vacuum-assisted alloy casting.',
    detail: 'Molds are preheated in temperature-controlled burnout kilns before gold alloys are melted and drawn into the cavity using vacuum assistance, preventing oxidation and internal micro-porosity.',
    image: '/images/mfg_stage3_casting.jpg',
    layout: 'right'
  },
  {
    step: '04',
    overviewTitle: 'Filing & Bench Assembly',
    processTitle: 'Filing & Bench Assembly',
    summary: 'Precision hand filing, sprue removal, and mechanical joinery.',
    detail: 'Skilled craftsmen carefully remove sprue stubs, true up shanks and hinges, and assemble multi-part components. Hand filing ensures seamless joint transitions and precise dimensional fit.',
    image: '/images/mfg_stage4_filing.jpg',
    layout: 'full'
  },
  {
    step: '05',
    overviewTitle: 'Stone Setting',
    processTitle: 'Stone Setting',
    summary: 'Microscope-assisted prong, channel, and pave setting.',
    detail: 'Expert setters secure gemstones and diamonds using precision microscopes, burnishing prongs and bead rails uniformly to ensure maximum stone security and light reflection.',
    image: '/images/mfg_stage5_setting.jpg',
    layout: 'left'
  },
  {
    step: '06',
    overviewTitle: 'Multi-Stage Polishing',
    processTitle: 'Multi-Stage Polishing',
    summary: 'Stepwise rotary buffing, ultrasonic cleaning, and lap finishing.',
    detail: 'Components progress through coarse, medium, and mirror-compound polishing stages. Specialized laps preserve crisp edges, followed by multi-cycle ultrasonic cavitation cleaning.',
    image: '/images/mfg_stage6_polishing.jpg',
    layout: 'right'
  },
  {
    step: '07',
    overviewTitle: 'Quality Inspection',
    processTitle: 'Quality Inspection',
    summary: 'Dimensional verification, metallurgical purity check, and finish review.',
    detail: 'Every batch undergoes rigorous quality inspection covering alloy karat certification, weight compliance, clasp engagement cycles, and microscopic surface evaluation prior to dispatch.',
    image: '/images/mfg_stage7_inspection.jpg',
    layout: 'full'
  }
];

function renderCheckIcon() {
  return `
    <span class="mfg-ed-check-circle" aria-hidden="true">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
  `;
}

function renderSkilledWorkBanner() {
  return `
    <section class="mfg-ed-banner-section" aria-label="Skilled Work and Considered Finishing">
      <div class="mfg-ed-full-banner">
        <img src="/images/mfg_skilled_banner.jpg" alt="Master jeweller finishing a fine diamond and gold necklace" class="mfg-ed-full-banner-img" loading="lazy">
        <div class="mfg-ed-full-banner-scrim" aria-hidden="true"></div>
        <div class="container mfg-ed-full-banner-inner">
          <div class="mfg-ed-full-banner-content">
            <h2 class="mfg-ed-full-banner-title">
              Skilled Work.<br>Considered Finishing.
            </h2>
            <p class="mfg-ed-full-banner-desc">
              Explore the people and techniques behind jewellery finishing, with a closer look at the craftsmanship involved in AJC&rsquo;s manufacturing operations.
            </p>
            <a href="#/manufacturing?tab=craftsmanship" class="mfg-ed-white-pill-btn">
              <span>Explore Craftsmanship</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderManufacturingView(queryParams = {}) {
  const activeTab = queryParams.tab || 'overview';

  return `
    <div class="page-manufacturing-editorial">

      <!-- 01. FULL-BLEED GOLD RINGS HERO -->
      <section class="mfg-ed-hero" aria-label="Jewellery Manufacturing for Business Partners">
        <img
          src="/images/figma_downloaded/img_7224.png"
          alt="Fine gold rings crafted by AJC Jewel Manufacturers Limited"
          class="mfg-ed-hero-bg"
          loading="eager"
        >
        <div class="mfg-ed-hero-scrim" aria-hidden="true"></div>
        <div class="mfg-ed-hero-bottom-fade" aria-hidden="true"></div>

        <div class="container mfg-ed-hero-container">
          <div class="mfg-ed-hero-content">
            <div class="mfg-ed-hero-meta">
              <span class="mfg-ed-meta-icon" aria-hidden="true">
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
              <div class="mfg-ed-meta-text">
                <div class="mfg-ed-meta-company">${COMPANY_INFO.legalName}</div>
                <div class="mfg-ed-meta-sub">
                  Public Company &middot; <a href="#/investors" class="mfg-ed-meta-link">Investor relations &rarr;</a>
                </div>
              </div>
            </div>

            <h1 class="mfg-ed-hero-title">
              Jewellery<br>Manufacturing for<br>Business Partners
            </h1>
            <p class="mfg-ed-hero-desc">
              Explore AJC&rsquo;s design capabilities, manufacturing processes, craftsmanship and facilities. Connect with our team to discuss your jewellery sourcing and manufacturing requirements.
            </p>
          </div>
        </div>
      </section>

      <!-- 02. HORIZONTAL PILL TABS NAVIGATION -->
      <section class="mfg-ed-tabs-section" aria-label="Manufacturing Sections">
        <div class="container">
          <div class="mfg-ed-tabs-row" role="tablist">
            ${MFG_TABS.map(t => {
              const isActive = activeTab === t.id;
              return `
                <a
                  href="#/manufacturing${t.id === 'overview' ? '' : `?tab=${t.id}`}"
                  class="mfg-ed-tab-pill ${isActive ? 'active' : ''}"
                  role="tab"
                  aria-selected="${isActive ? 'true' : 'false'}"
                >
                  ${t.label}
                </a>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 03. ACTIVE TAB CONTENT -->
      ${renderTabContent(activeTab)}

    </div>
  `;
}

function renderTabContent(tab) {
  switch (tab) {
    case 'cad':
      return `
        <section class="mfg-ed-section mfg-ed-cad-section">
          <div class="container">
            <div class="mfg-ed-header-block">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>R &amp; D Digital Engineering</span>
              </div>
              <h2 class="mfg-ed-heading">
                In-House <span class="serif-gold-accent">Design &amp; 3D CAD Development</span>
              </h2>
              <p class="mfg-ed-sub">
                Our dedicated design and CAD studio bridges creative aesthetics with mechanical jewellery engineering. We develop proprietary collections and adapt client concepts for optimized gold weight and stone setting security.
              </p>
            </div>

            <div class="mfg-ed-cad-split">
              <div class="mfg-ed-feature-photo-card">
                <img src="/images/figma_col_featured.png" alt="Design and CAD Development at AJC" class="mfg-ed-feature-photo-img" loading="lazy">
                <div class="mfg-ed-feature-photo-scrim" aria-hidden="true"></div>
                <div class="mfg-ed-feature-photo-body">
                  <h3 class="mfg-ed-feature-photo-title">Design &amp; CAD<br>Development</h3>
                  <p class="mfg-ed-feature-photo-desc">
                    Digital conceptualization through our in-house design and CAD team.
                  </p>
                  <a href="#/enquiry?type=custom" class="mfg-ed-white-pill-btn">
                    <span>Discuss Your Requirement</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>

              <div class="mfg-ed-cad-details">
                <div class="mfg-ed-eyebrow">
                  <span class="mfg-ed-dot"></span>
                  <span>From Concept to CAD</span>
                </div>
                <h3 class="mfg-ed-subheading">Virtual Prototype Validation</h3>
                <p class="mfg-ed-body">
                  Design development helps translate a jewellery idea into a model that can be reviewed before manufacturing. The final workflow, available design services and approval stages should be confirmed with AJC.
                </p>

                <div class="mfg-ed-cap-list">
                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 01 &mdash; In-house Design</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Learn about the design work supported by AJC&rsquo;s team.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 02 &mdash; CAD Development</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Explore approved CAD examples and understand how they support design preparation.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 03 &mdash; Design Examples</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Review selected designs alongside their corresponding finished jewellery, where available.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        ${renderSkilledWorkBanner()}
      `;

    case 'process':
      return `
        <section class="mfg-ed-section mfg-ed-process-section">
          <div class="container">
            <div class="mfg-ed-header-block mfg-ed-process-header">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Production Flow</span>
              </div>
              <h2 class="mfg-ed-heading">
                How Jewellery Moves <span class="serif-gold-accent">Through Production</span>
              </h2>
              <p class="mfg-ed-sub">
                Each gold jewellery piece passes through documented checkpoints from CAD modeling and wax tree assembly through vacuum casting, bench finishing, and quality verification.
              </p>
            </div>

            <div class="mfg-ed-process-gallery">
              ${PROCESS_STAGES.map(stage => `
                <article class="mfg-ed-stage-block mfg-ed-stage-${stage.layout}" id="stage-${stage.step}">
                  <div class="mfg-ed-stage-media">
                    <img src="${stage.image}" alt="${stage.processTitle}" loading="lazy">
                  </div>
                  <div class="mfg-ed-stage-caption">
                    <div class="mfg-ed-stage-label">STAGE ${stage.step}</div>
                    <h3 class="mfg-ed-stage-title">${stage.processTitle}</h3>
                    <p class="mfg-ed-stage-desc">${stage.detail}</p>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>
      `;

    case 'custom':
      return `
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Bespoke B2B Service</span>
              </div>
              <h2 class="mfg-ed-heading">
                Custom Jewellery <span class="serif-gold-accent">Manufacturing</span>
              </h2>
              <p class="mfg-ed-sub">
                Custom Jewellery at AJC is an industrial manufacturing capability built for retailers and brand houses. We engineer private-label collections, bespoke corporate orders, and specialized regional lines directly for our trade partners.
              </p>
            </div>

            <div class="mfg-ed-cad-split">
              <div class="mfg-ed-feature-photo-card">
                <img src="/images/mfg_emerald_plinth.jpg" alt="Custom Jewellery Manufacturing at AJC" class="mfg-ed-feature-photo-img" loading="lazy">
                <div class="mfg-ed-feature-photo-scrim" aria-hidden="true"></div>
                <div class="mfg-ed-feature-photo-body">
                  <h3 class="mfg-ed-feature-photo-title">Private-Label &amp;<br>Bespoke Lines</h3>
                  <p class="mfg-ed-feature-photo-desc">
                    Confidential production collaboration from client briefs to hallmarked finished jewellery.
                  </p>
                  <a href="#/enquiry?type=custom" class="mfg-ed-white-pill-btn">
                    <span>Discuss Your Requirement</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>

              <div class="mfg-ed-cad-details">
                <div class="mfg-ed-eyebrow">
                  <span class="mfg-ed-dot"></span>
                  <span>Direct Production Collaboration</span>
                </div>
                <h3 class="mfg-ed-subheading">Built Around Retail Specifications</h3>
                <p class="mfg-ed-body">
                  Our engineering and bench teams work closely with jewellery retailers to calibrate gold weight, purity tolerances, stone settings, and batch lead times under strict confidentiality.
                </p>

                <div class="mfg-ed-cap-list">
                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 01 &mdash; Client CAD Adaptation</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Supply your 3D CAD files (.3dm, .stl) for mass-production casting optimization and batch manufacturing.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 02 &mdash; Concept-to-Casting</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Provide rough sketches or design briefs; our R&amp;D designers generate complete CAD specifications for approval.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Capability 03 &mdash; Typographic Name Lines</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Multi-script laser cutting and micro-assembly for high-volume customized nameplate and monogram jewellery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        ${renderSkilledWorkBanner()}
      `;

    case 'craftsmanship':
      return `
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Artisan Precision</span>
              </div>
              <h2 class="mfg-ed-heading">
                Craftsmanship &amp; <span class="serif-gold-accent">Quality Control</span>
              </h2>
              <p class="mfg-ed-sub">
                While CAD and vacuum casting provide repeatable geometry, the tactile refinement of every piece relies on our ~100 skilled craftsmen and multi-stage quality inspectors.
              </p>
            </div>

            <div class="mfg-ed-cad-split">
              <div class="mfg-ed-feature-photo-card">
                <img src="/images/mfg_stage7_inspection.jpg" alt="Quality inspection at AJC workbench" class="mfg-ed-feature-photo-img" loading="lazy">
                <div class="mfg-ed-feature-photo-scrim" aria-hidden="true"></div>
                <div class="mfg-ed-feature-photo-body">
                  <h3 class="mfg-ed-feature-photo-title">Multi-Stage<br>Quality Protocol</h3>
                  <p class="mfg-ed-feature-photo-desc">
                    Microscopic verification, weight tolerance logging, and finish review before dispatch.
                  </p>
                  <a href="#/enquiry" class="mfg-ed-white-pill-btn">
                    <span>Discuss Your Requirement</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>

              <div class="mfg-ed-cad-details">
                <div class="mfg-ed-eyebrow">
                  <span class="mfg-ed-dot"></span>
                  <span>Bench Expertise</span>
                </div>
                <h3 class="mfg-ed-subheading">Master Bench Workers &amp; Inspectors</h3>
                <p class="mfg-ed-body">
                  Our filing, stone setting, and polishing specialists bring decades of goldsmithing heritage to every batch, verified through structured stage-gate checkpoints.
                </p>

                <div class="mfg-ed-cap-list">
                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Standard 01 &mdash; Hand Filing &amp; Joinery</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Delicate filigree joinery, smooth hinge pinning, and seamless sprue finishing at the bench.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Standard 02 &mdash; Microscope Stone Setting</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Uniform prong burnishing and bead rail calibration for long-term stone security and brilliance.</p>
                  </div>

                  <div class="mfg-ed-cap-item">
                    <div class="mfg-ed-cap-head">
                      ${renderCheckIcon()}
                      <span class="mfg-ed-cap-title">Standard 03 &mdash; Purity &amp; Dimensional Audit</span>
                    </div>
                    <p class="mfg-ed-cap-desc">Metallurgical karat verification, caliper checks, and clasp tension testing on every batch.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        ${renderSkilledWorkBanner()}
      `;

    case 'facilities':
      return `
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Physical Infrastructure</span>
              </div>
              <h2 class="mfg-ed-heading">
                Facilities &amp; <span class="serif-gold-accent">Industrial Premises</span>
              </h2>
              <p class="mfg-ed-sub">
                AJC Jewel Manufacturers Limited operates from an institutional 15,000 sq ft manufacturing facility established at Inkel Industrial Park, Malappuram, Kerala.
              </p>
            </div>

            <div class="mfg-ed-split-block">
              <div class="mfg-ed-square-frame">
                <img src="/images/about_showroom.jpg" alt="AJC Jewel Manufacturers Limited facility and showroom" loading="lazy">
              </div>

              <div class="mfg-ed-split-copy">
                <h3 class="mfg-ed-split-heading">
                  Inkel Greens Educity<br>
                  <span class="serif-gold-accent">Manufacturing Plant</span>
                </h3>
                <p class="mfg-ed-body">
                  Located within the structured industrial environment of Inkel Greens Educity, our plant houses dedicated CAD modeling studios, automated waxing stations, vacuum investment casting units, and hand finishing benches.
                </p>
                <p class="mfg-ed-body">
                  ${COMPANY_INFO.registeredAddress.line1}, ${COMPANY_INFO.registeredAddress.line2}, ${COMPANY_INFO.registeredAddress.city}, ${COMPANY_INFO.registeredAddress.state} &ndash; ${COMPANY_INFO.registeredAddress.pincode}.
                </p>

                <div class="mfg-ed-btn-row">
                  <a href="#/contact" class="mfg-ed-btn-primary">Visit or Contact Office</a>
                  <a href="#/enquiry" class="mfg-ed-btn-secondary">Start a Business Enquiry</a>
                </div>

                <div class="mfg-ed-metrics-row">
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">15,000</div>
                    <div class="mfg-ed-metric-label">sq ft facility</div>
                  </div>
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">~100</div>
                    <div class="mfg-ed-metric-label">employees</div>
                  </div>
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">2018</div>
                    <div class="mfg-ed-metric-label">AJC established</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        ${renderSkilledWorkBanner()}
      `;

    default: // overview
      return `
        <!-- SECTION A: VERIFIED CAPACITY -->
        <section class="mfg-ed-section mfg-ed-intro-section">
          <div class="container">
            <div class="mfg-ed-header-block">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Verified Capacity</span>
              </div>
              <h2 class="mfg-ed-heading">
                The Capabilities Behind <span class="serif-gold-accent">Every Piece</span>
              </h2>
              <p class="mfg-ed-sub">
                AJC brings together design and CAD capabilities, jewellery manufacturing processes, skilled workmanship and a 15,000 sq ft facility in Malappuram, Kerala. Explore our production capabilities to understand the work behind our jewellery and how we support business partners.
              </p>
              <div class="mfg-ed-btn-row">
                <a href="#/manufacturing?tab=process" class="mfg-ed-btn-primary">Explore the Manufacturing Process</a>
                <a href="#/enquiry" class="mfg-ed-btn-secondary">Discuss Your Requirements</a>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION B: FROM DESIGN TO FINISHED JEWELLERY -->
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block mfg-ed-mb-36">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Overview</span>
              </div>
              <h2 class="mfg-ed-heading">
                From Design to<br>
                <span class="serif-gold-accent">Finished Jewellery</span>
              </h2>
              <p class="mfg-ed-sub">
                Understand the key pillars behind AJC&rsquo;s jewellery manufacturing operations, from design development to skilled workmanship and dedicated facilities.
              </p>
            </div>

            <div class="mfg-ed-split-block">
              <div class="mfg-ed-square-frame">
                <img src="/images/mfg_gloved_emerald.jpg" alt="Fine emerald ring presented in ivory silk glove" loading="lazy">
              </div>

              <div class="mfg-ed-split-copy">
                <h3 class="mfg-ed-split-heading">
                  From Design Development<br>
                  <span class="serif-gold-accent">to Finishing</span>
                </h3>
                <p class="mfg-ed-body">
                  Located at Inkel Greens Educity in Malappuram, Kerala, AJC Jewel Manufacturers Limited combines design capabilities, modern equipment and skilled workmanship in its jewellery manufacturing operations.
                </p>
                <p class="mfg-ed-body">
                  Our operations support jewellery businesses looking for dependable manufacturing capabilities and consistent production support.
                </p>

                <div class="mfg-ed-btn-row">
                  <a href="#/manufacturing?tab=facilities" class="mfg-ed-btn-primary">Explore Manufacturing Capabilities</a>
                </div>

                <div class="mfg-ed-metrics-row">
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">15,000</div>
                    <div class="mfg-ed-metric-label">sq ft facility</div>
                  </div>
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">~100</div>
                    <div class="mfg-ed-metric-label">employees</div>
                  </div>
                  <div class="mfg-ed-metric-card">
                    <div class="mfg-ed-metric-val">2018</div>
                    <div class="mfg-ed-metric-label">AJC established</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION C: BUILT AROUND THE WORK BEHIND THE PRODUCT (7-CARD BENTO MOSAIC) -->
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block mfg-ed-mb-36">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Explore the Craft</span>
              </div>
              <h2 class="mfg-ed-heading">
                Built around the work<br>
                <span class="serif-gold-accent">behind the product</span>
              </h2>
              <p class="mfg-ed-sub">
                Discover how AJC approaches jewellery development, production, craftsmanship and quality &mdash; and explore each area in detail.
              </p>
            </div>

            <div class="mfg-ed-bento-rows">
              <!-- Row 1: Wide Left + Compact Right -->
              <div class="mfg-ed-bento-row mfg-ed-bento-row-1">
                ${renderBentoStageCard(PROCESS_STAGES[0])}
                ${renderBentoStageCard(PROCESS_STAGES[1])}
              </div>

              <!-- Row 2: Compact Left + Wide Right -->
              <div class="mfg-ed-bento-row mfg-ed-bento-row-2">
                ${renderBentoStageCard(PROCESS_STAGES[2])}
                ${renderBentoStageCard(PROCESS_STAGES[3])}
              </div>

              <!-- Row 3: 3 Equal Columns -->
              <div class="mfg-ed-bento-row mfg-ed-bento-row-3">
                ${renderBentoStageCard(PROCESS_STAGES[4])}
                ${renderBentoStageCard(PROCESS_STAGES[5])}
                ${renderBentoStageCard(PROCESS_STAGES[6])}
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION D: FROM DESIGN CONCEPT TO PRODUCTION -->
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-split-block">
              <div class="mfg-ed-square-frame">
                <img src="/images/mfg_emerald_plinth.jpg" alt="Gold solitaire diamond ring on green marble plinth" loading="lazy">
              </div>

              <div class="mfg-ed-split-copy">
                <h2 class="mfg-ed-split-heading">
                  From Design Concept<br>
                  <span class="serif-gold-accent">to Production</span>
                </h2>
                <p class="mfg-ed-body">
                  AJC&rsquo;s in-house design and CAD capabilities support jewellery development before manufacturing begins, helping translate concepts into structured designs suited for production.
                </p>
                <div class="mfg-ed-btn-row">
                  <a href="#/manufacturing?tab=cad" class="mfg-ed-btn-primary">Explore Design &amp; CAD</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION E: UNDERSTAND THE WORK BEHIND THE PRODUCT (4 STAGE CARDS) -->
        <section class="mfg-ed-section">
          <div class="container">
            <div class="mfg-ed-header-block mfg-ed-mb-32">
              <div class="mfg-ed-eyebrow">
                <span class="mfg-ed-dot"></span>
                <span>Production Stages</span>
              </div>
              <h2 class="mfg-ed-heading">
                Understand the Work<br>
                <span class="serif-gold-accent">Behind the Product</span>
              </h2>
              <p class="mfg-ed-sub">
                From initial digital preparation to final quality verification, every production batch follows four disciplined operational pillars across our Malappuram facility.
              </p>
            </div>

            <div class="mfg-ed-4stage-grid">
              <article class="mfg-ed-stage-pillar">
                <div class="mfg-ed-pillar-num">STAGE 01</div>
                <h3 class="mfg-ed-pillar-title">Design preparation</h3>
                <p class="mfg-ed-pillar-desc">Design and CAD preparation where applicable before production.</p>
              </article>

              <article class="mfg-ed-stage-pillar">
                <div class="mfg-ed-pillar-num">STAGE 02</div>
                <h3 class="mfg-ed-pillar-title">Production</h3>
                <p class="mfg-ed-pillar-desc">Manufacturing workflows supported by dedicated casting protocols.</p>
              </article>

              <article class="mfg-ed-stage-pillar">
                <div class="mfg-ed-pillar-num">STAGE 03</div>
                <h3 class="mfg-ed-pillar-title">Finishing</h3>
                <p class="mfg-ed-pillar-desc">Careful detailing, bench filing, polishing and refinement.</p>
              </article>

              <article class="mfg-ed-stage-pillar">
                <div class="mfg-ed-pillar-num">STAGE 04</div>
                <h3 class="mfg-ed-pillar-title">Inspection</h3>
                <p class="mfg-ed-pillar-desc">Quality checks across key steps of manufacturing and finish.</p>
              </article>
            </div>
          </div>
        </section>

        <!-- SECTION F: SKILLED WORK. CONSIDERED FINISHING. -->
        ${renderSkilledWorkBanner()}
      `;
  }
}

function renderBentoStageCard(stage) {
  return `
    <article class="mfg-ed-bento-card">
      <img src="${stage.image}" alt="${stage.overviewTitle}" class="mfg-ed-bento-img" loading="lazy">
      <div class="mfg-ed-bento-scrim" aria-hidden="true"></div>
      <div class="mfg-ed-bento-body">
        <h3 class="mfg-ed-bento-title">${stage.overviewTitle}</h3>
        <p class="mfg-ed-bento-desc">${stage.summary}</p>
        <a href="#/manufacturing?tab=process" class="mfg-ed-bento-btn">
          <span>Read details</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>
  `;
}
