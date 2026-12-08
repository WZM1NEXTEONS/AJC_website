/**
 * Collections & Design Series View - AJC Jewel Manufacturers Limited
 * Matches the uploaded Products / Collections editorial design.
 */

import { openProductDialog } from '../components/ProductModal.js';

export function renderCollectionsView(queryParams = {}) {
  return `
    <div class="page-collections-editorial">
      <!-- 01 FULL-BLEED HERO SECTION -->
      <section class="col-hero-section col-hero-fullbleed" aria-label="Collections and Design Series Introduction">
        <img src="/images/collections_hero_banner.jpg"
             alt="Collections and Design Series — Fine gold jewellery"
             class="col-hero-bg-img"
             loading="eager">
        <div class="col-hero-scrim" aria-hidden="true"></div>
        <div class="container col-hero-container">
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <div>
                <strong>AJC Jewel Manufacturers Limited</strong>
                <div class="col-hero-meta-sub">Public Company &middot; <a href="#/investors">Investor relations &rarr;</a></div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-hero-bottom-fade" aria-hidden="true"></div>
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
            <a href="#/enquiry?type=wholesale&category=featured" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid">
            <!-- Left Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/FigmaImages/image_14.png');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore selected designs from AJC's jewellery range to find styles suited to your retail assortment.
                </p>
                <a href="#/enquiry?type=wholesale&category=featured" class="btn-col-pill-white">
                  Explore Featured Designs
                </a>
              </div>
            </article>

            <!-- Product Card 1 -->
            <a href="#/product/AJC-ER-204" class="col-product-card" aria-label="View Mesi amro Earrings details">
              <div class="col-product-img-wrap">
                <img src="/FigmaImages/image_11.png" alt="Mesi amro Earrings" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Earrings</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-RN-101" class="col-product-card" aria-label="View Altro Almer Rings details">
              <div class="col-product-img-wrap">
                <img src="/images/figma_cat_ring.png" alt="Altro Almer Rings" class="col-product-img" loading="lazy">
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
            <a href="#/enquiry?type=wholesale&category=new-designs" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid reversed">
            <!-- Product Card 1 -->
            <a href="#/product/AJC-BG-515" class="col-product-card" aria-label="View Mesi amro Earrings bangles details">
              <div class="col-product-img-wrap">
                <img src="/FigmaImages/image_08.png" alt="Mesi amro Bangles" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Bangles</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-BR-412" class="col-product-card" aria-label="View Mesi amro Earrings bracelets details">
              <div class="col-product-img-wrap">
                <img src="/images/col_charm_bracelet.jpg" alt="Mesi amro Bracelets" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Bracelets</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Right Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/figma_col_new.png');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore new additions to the range and find designs to consider for your next wholesale selection.
                </p>
                <a href="#/enquiry?type=wholesale&category=new-designs" class="btn-col-pill-white">
                  Explore New Designs
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 04 NAME JEWELLERY -->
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
            <a href="#/enquiry?type=custom&category=name-jewellery" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid">
            <!-- Left Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/FigmaImages/image_15.png');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Explore name jewellery designs created around personalised lettering and individual expression
                </p>
                <a href="#/enquiry?type=custom&category=name-jewellery" class="btn-col-pill-white">
                  View Name Jewellery Designs
                </a>
              </div>
            </article>

            <!-- Product Card 1 -->
            <a href="#/product/AJC-NJ-805" class="col-product-card" aria-label="View Name Necklace details">
              <div class="col-product-img-wrap">
                <img src="/images/col_heart_pendant.jpg" alt="Filigree Heart Name Necklace" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Name Necklace</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-NJ-805" class="col-product-card" aria-label="View Name Pendant details">
              <div class="col-product-img-wrap">
                <img src="/images/pdt_geometric_pendant.png" alt="Geometric Name Pendant" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Name Pendant</span>
                <h3 class="col-product-name">Mesi amro Earrings</h3>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 05 OTHER COLLECTIONS -->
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
            <a href="#/enquiry?type=wholesale" class="btn-col-view-all">View All</a>
          </div>

          <div class="col-tri-grid reversed">
            <!-- Product Card 1 -->
            <a href="#/product/AJC-RN-101" class="col-product-card" aria-label="View Royal Floral Wings Ring">
              <div class="col-product-img-wrap">
                <img src="/images/col_royal_ring.jpg" alt="Royal Floral Wings" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Rings</span>
                <h3 class="col-product-name">Royal Floral Wings</h3>
              </div>
            </a>

            <!-- Product Card 2 -->
            <a href="#/product/AJC-NK-308" class="col-product-card" aria-label="View Sparkle Crown Pendant">
              <div class="col-product-img-wrap">
                <img src="/images/col_crown_pendant.jpg" alt="Sparkle Crown Pendant" class="col-product-img" loading="lazy">
              </div>
              <div class="col-product-meta">
                <span class="col-product-category">Pendants</span>
                <h3 class="col-product-name">Sparkle Crown Pendant</h3>
              </div>
            </a>

            <!-- Right Editorial Banner -->
            <article class="col-editorial-card" style="background-image: url('/images/col_other_banner_clean.jpg');">
              <div class="col-editorial-content">
                <p class="col-editorial-text">
                  Browse additional designs across AJC's jewellery range. Connect with our team to identify products that align with your retail assortment and wholesale requirements.
                </p>
                <a href="#/enquiry?type=wholesale" class="btn-col-pill-white">
                  Explore New Designs
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 06 FROM JEWELLERY DESIGNS TO MANUFACTURING (SPLIT BANNER) -->
      <section class="col-mfg-feature" aria-label="Jewellery Designs to Manufacturing Bridge">
        <div class="col-mfg-grid">
          <!-- Left: Goldsmith Workbench Photography -->
          <div class="col-mfg-photo-wrap">
            <img src="/images/figma_downloaded/img_0be8.png"
                 alt="Artisan jeweler at workbench setting gemstones and crafting jewellery"
                 class="col-mfg-photo"
                 loading="lazy">
          </div>

          <!-- Right: Content Showcase with Floating Necklace -->
          <div class="col-mfg-content-box">
            <h2 class="col-mfg-headline">
              From Jewellery Designs to<br>Manufacturing
            </h2>
            <img src="/FigmaImages/image_13.png"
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
      </section>
    </div>
  `;
}

export function setupCollectionsInteractions() {
  // Bind product cards on Collections/Products editorial page to open quick-view dialog
  document.querySelectorAll('.col-product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const href = card.getAttribute('href') || '';
      const id = href.replace('#/product/', '');
      const name = card.querySelector('.col-product-name')?.textContent?.trim();
      const category = card.querySelector('.col-product-category')?.textContent?.trim();
      const image = card.querySelector('img')?.getAttribute('src');
      openProductDialog({ id, name, category, image });
    });
  });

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
