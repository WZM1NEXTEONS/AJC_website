/**
 * Header Component - AJC Jewel Manufacturers Limited
 * Strictly follows Section 08 of specification:
 * Primary navigation: Products, Collections, Manufacturing, About AJC, Investors, Contact
 * Primary CTA: Start an Enquiry
 */

export function renderHeader(currentRoute = "") {
  const isProducts = currentRoute.startsWith("/products") || currentRoute.startsWith("/product/");
  const isCollections = currentRoute.startsWith("/collections") || currentRoute.startsWith("/category") || currentRoute.startsWith("/categories");
  const isManufacturing = currentRoute.startsWith("/manufacturing");
  const isAbout = currentRoute.startsWith("/about");
  const isInvestors = currentRoute.startsWith("/investors");
  const isContact = currentRoute.startsWith("/contact");

  const isEnquiry = currentRoute.startsWith("/enquiry");
  const useGlassHeader = currentRoute === "/" || currentRoute === "" || isProducts || isCollections || isContact || isEnquiry;

  return `
    <header class="site-header ${useGlassHeader ? 'home-header-glass' : ''}" id="main-header">
      <div class="header-floating-pill">
        <!-- Brand Identity -->
        <a href="#/" class="brand-identity" aria-label="AJC Jewel Manufacturers Limited Home">
          <span class="brand-name-bold">AJC<span class="brand-dot"></span></span>
        </a>

        <!-- Primary Navigation from Figma Specification -->
        <nav class="desktop-nav-ref" aria-label="Main Navigation">
          <a href="#/products" class="nav-item-ref ${isProducts ? 'active' : ''}">
            Products
          </a>
          <a href="#/collections" class="nav-item-ref ${isCollections ? 'active' : ''}">
            Collections
          </a>
          <a href="#/manufacturing" class="nav-item-ref ${isManufacturing ? 'active' : ''}">
            Manufacturing
          </a>
          <a href="#/about" class="nav-item-ref ${isAbout ? 'active' : ''}">
            About AJC
          </a>
          <a href="#/investors" class="nav-item-ref ${isInvestors ? 'active' : ''}">
            Investors
          </a>
          <a href="#/contact" class="nav-item-ref ${isContact ? 'active' : ''}">
            Contact
          </a>
        </nav>

        <!-- Header Actions -->
        <div class="header-actions-ref">
          <!-- Search Utility -->
          <button type="button" class="search-trigger" id="search-open-btn" aria-label="Search catalogue and disclosures">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <!-- Primary CTA from Figma -->
          <a href="#/enquiry" class="btn-header-enquiry">
            Start an Enquiry &rarr;
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button type="button" class="mobile-nav-toggle" id="mobile-nav-btn" aria-label="Toggle mobile menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  `;
}
