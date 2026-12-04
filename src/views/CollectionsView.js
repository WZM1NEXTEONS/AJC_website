/**
 * Collections & Design Series View - AJC Jewel Manufacturers Limited
 * Exact implementation of the approved luxury cream & gold editorial UI design.
 */

export function renderCollectionsView(queryParams = {}) {
  return `
    <div class="page-collections-editorial">
      <!-- 01 HERO SECTION -->
      <section class="col-hero-section" aria-label="Collections and Design Series Introduction">
        <div class="container">
          <div class="col-hero-container">
            <!-- Left Hero Content -->
            <div class="col-hero-left">
              <h1 class="col-hero-title">
                Collections &amp;
                <span>Design Series</span>
              </h1>
              <p class="col-hero-desc">
                Explore AJC's jewellery collections, bringing together distinct designs and manufacturing expertise to support your retail assortment.
              </p>
              <div class="col-hero-action">
                <a href="#/enquiry?type=wholesale" class="btn-col-hero">
                  Start a Business Enquiry
                </a>
              </div>
              <div class="col-hero-meta">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 21h18M3 7v14M21 7v14M6 11h3M6 15h3M15 11h3M15 15h3M9 3l3 4h-6z"/>
                </svg>
                <div>
                  <strong style="color: #38322A; font-weight: 600;">AJC Jewel Manufacturers Limited</strong>
                  <div style="font-size: 0.73rem; color: #8A8175;">Public Company Limited by Shares • CIN: U93090KL2018PLC052621</div>
                </div>
              </div>
            </div>

            <!-- Right Hero Media -->
            <div class="col-hero-right">
              <div class="col-hero-img-wrap">
                <img src="/images/design_hero_loupe.jpg" 
                     alt="Woman inspecting fine gold jewellery with magnifying loupe" 
                     class="col-hero-img" 
                     loading="eager">
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 02 FEATURED COLLECTIONS -->
      <section class="col-content-section" id="featured-collections" aria-label="Featured Collections">
        <div class="container">
          <div class="col-section-header">
            <div>
              <div class="col-section-eyebrow">
                <span aria-hidden="true">&bull;</span> Curated for Wholesale Sourcing
              </div>
              <h2 class="col-section-title">
                Featured <em>Collections</em>
              </h2>
            </div>
            <a href="#/products?category=earrings" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid">
            <!-- Left Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/design_featured_banner.jpg');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore selected designs from AJC's jewellery range to find styles suited to your retail assortment.
                </p>
                <a href="#/products?category=earrings" class="btn-col-pill-white">
                  Explore Featured Designs
                </a>
              </div>
            </article>

            <!-- Product Card 1 -->
            <a href="#/product/AJC-ER-204" class="col-product-card" aria-label="View Mesi amro Earrings details">
              <div class="col-product-img-wrap">
                <img src="/images/design_prod_earring.jpg" alt="Mesi amro Earrings" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Earrings</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-RN-101" class="col-product-card" aria-label="View Altro Almer Rings details">
              <div class="col-product-img-wrap">
                <img src="/images/design_prod_ring.jpg" alt="Altro Almer Rings" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Rings</span>
                <h3 class="col-product-name">Altro Almer Rings</h3>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 03 EXPLORE WHAT'S NEW -->
      <section class="col-content-section" id="whats-new" aria-label="Explore What's New">
        <div class="container">
          <div class="col-section-header">
            <div>
              <div class="col-section-eyebrow">
                <span aria-hidden="true">&bull;</span> Recent Additions
              </div>
              <h2 class="col-section-title">
                Explore <em>What's New</em>
              </h2>
            </div>
            <a href="#/products?category=bangles" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid reversed">
            <!-- Product Card 1 -->
            <a href="#/product/AJC-BG-515" class="col-product-card" aria-label="View Mesi amro Bangles details">
              <div class="col-product-img-wrap">
                <img src="/images/design_prod_bangle.jpg" alt="Mesi amro Bangles" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Bangles</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-BR-412" class="col-product-card" aria-label="View Mesi amro Bracelets details">
              <div class="col-product-img-wrap">
                <img src="/images/design_prod_bracelet.jpg" alt="Mesi amro Bracelets" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Bracelets</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Right Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/design_whatsnew_banner.jpg');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore new additions to the range and find designs to consider for your next wholesale selection.
                </p>
                <a href="#/products?category=bracelets" class="btn-col-pill-white">
                  Explore New Designs
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 04 FROM JEWELLERY DESIGNS TO MANUFACTURING (SPLIT BANNER) -->
      <section class="col-mfg-feature" aria-label="Jewellery Designs to Manufacturing Bridge">
        <div class="container">
          <div class="col-mfg-grid">
            <!-- Left: Goldsmith Workbench Photography -->
            <div class="col-mfg-photo-wrap">
              <img src="/images/design_mfg_bench.jpg" 
                   alt="Artisan jeweler at workbench setting gemstones and crafting jewellery" 
                   class="col-mfg-photo" 
                   loading="lazy">
            </div>

            <!-- Right: Content Showcase with Floating Necklace -->
            <div class="col-mfg-content-box">
              <h2 class="col-mfg-headline">
                From Jewellery Designs to<br>Manufacturing
              </h2>
              <img src="/images/design_mfg_necklace.png" 
                   alt="Amethyst and diamond fine collar necklace manufactured by AJC" 
                   class="col-mfg-necklace-img" 
                   loading="lazy">
              <p class="col-mfg-paragraph">
                AJC brings jewellery design and manufacturing together to support wholesale sourcing. Discuss your product requirements and explore the possibilities with our team.
              </p>
              <a href="#/enquiry?type=custom" class="btn-col-dark-pill">
                Discuss Your Requirements
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 05 NAME JEWELLERY -->
      <section class="col-content-section" id="name-jewellery" aria-label="Name Jewellery Collection">
        <div class="container">
          <div class="col-section-header">
            <div>
              <div class="col-section-eyebrow">
                <span aria-hidden="true">&bull;</span> Personalised Design Range
              </div>
              <h2 class="col-section-title">
                Name <em>Jewellery</em>
              </h2>
            </div>
            <a href="#/products?category=name-jewellery" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid">
            <!-- Left Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/design_name_banner.jpg');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore name jewellery designs created around personalised lettering and individual expression
                </p>
                <a href="#/products?category=name-jewellery" class="btn-col-pill-white">
                  View Name Jewellery Designs
                </a>
              </div>
            </article>

            <!-- Product Card 1 -->
            <a href="#/product/AJC-NK-308" class="col-product-card" aria-label="View Filigree Heart Name Pendant">
              <div class="col-product-img-wrap">
                <img src="/images/design_name_heart.jpg" alt="Filigree Heart Name Pendant" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Name Pendant</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-NK-308" class="col-product-card" aria-label="View Starburst Compass Name Pendant">
              <div class="col-product-img-wrap">
                <img src="/images/design_name_star.jpg" alt="Starburst Compass Name Pendant" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Name Pendant</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 06 OTHER COLLECTIONS -->
      <section class="col-content-section" id="other-collections" aria-label="Other Collections">
        <div class="container">
          <div class="col-section-header">
            <div>
              <div class="col-section-eyebrow">
                <span aria-hidden="true">&bull;</span> Explore the wider range
              </div>
              <h2 class="col-section-title">
                Other <em>Collections</em>
              </h2>
            </div>
            <a href="#/products" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid reversed">
            <!-- Product Card 1 -->
            <a href="#/product/AJC-RN-101" class="col-product-card" aria-label="View Royal Floral Wings Ring">
              <div class="col-product-img-wrap">
                <img src="/images/design_other_ring.jpg" alt="Royal Floral Wings Ring" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Rings</span>
                <h3 class="col-product-name">Royal Floral Wings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-NK-308" class="col-product-card" aria-label="View Sparkle Crown Pendant">
              <div class="col-product-img-wrap">
                <img src="/images/design_other_pendant.jpg" alt="Sparkle Crown Pendant" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Pendants</span>
                <h3 class="col-product-name">Sparkle Crown Pendant</h3>
              </div>
            </a>

            <!-- Right Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/design_other_banner.jpg');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Browse additional designs across AJC's jewellery range. Connect with our team to identify products that align with your retail assortment and wholesale requirements.
                </p>
                <a href="#/products" class="btn-col-pill-white">
                  Explore New Designs
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupCollectionsInteractions() {
  // Smooth scroll to collection hash targets if present
  const hash = window.location.hash;
  if (hash.includes('?id=')) {
    const id = hash.split('?id=')[1];
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }
}
