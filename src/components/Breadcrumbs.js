/**
 * Breadcrumbs Component
 */

export function renderBreadcrumbs(crumbs = []) {
  // Always starts with Home
  const allCrumbs = [{ label: 'Home', href: '#/' }, ...crumbs];

  return `
    <nav class="breadcrumbs" aria-label="Breadcrumbs">
      ${allCrumbs.map((crumb, idx) => {
        const isLast = idx === allCrumbs.length - 1;
        if (isLast) {
          return `<span aria-current="page" style="color: var(--color-walnut); font-weight: 500;">${crumb.label}</span>`;
        }
        return `
          <a href="${crumb.href}">${crumb.label}</a>
          <span class="breadcrumbs-separator">/</span>
        `;
      }).join('')}
    </nav>
  `;
}
