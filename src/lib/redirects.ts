/**
 * Old product pages that duplicated a Solid Carbide family page. The family page (linked from
 * /products/solid-carbide) is the one version kept; these addresses send visitors and search engines
 * there. In the app: <Navigate replace>. In the build: a small redirect page (canonical + meta refresh,
 * noindex) written by scripts/prerender.ts, because GitHub Pages cannot send server redirects.
 */
export const PRODUCT_REDIRECTS: Record<string, string> = {
  '/products/finishing-application-solid-carbide-endmill': '/products/solid-carbide/sc-end-mills',
  '/products/solid-carbide-reamers': '/products/solid-carbide/sc-reamers',
  '/products/solid-carbide-drills': '/products/solid-carbide/sc-drills',
  // Specialized Solutions was withdrawn (client request, 4 Dec 2026): its pages land on the product range.
  '/products/specialized': '/products',
  '/products/specialized/special-solutions': '/products',
  '/products/pcd-special-tool': '/products',
  '/products/pcd-combination-tool': '/products',
  '/products/pcd-form-tool': '/products',
  '/products/stepped-special-tool': '/products',
  '/products/brazed-carbide-form-tool': '/products',
  '/products/special-carbide-tool': '/products',
  // PCD Tools and PCD Technology now sit on the PCD page itself.
  '/products/pcd/pcd-tooling': '/products/pcd#pcd-tooling',
  '/products/pcd/pcd-technology': '/products/pcd#pcd-technology',
};

/** Where a link to a product should go: its family page if the product page was merged into it. */
export function productPath(slug: string): string {
  // (Only /products/<slug> addresses are looked up here; the PCD sub-pages are linked directly.)
  const path = `/products/${slug}`;
  return PRODUCT_REDIRECTS[path] ?? path;
}
