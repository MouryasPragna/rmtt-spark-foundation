import { products } from '../data/products';
import { categories } from '../pages/productsData';
import { PRODUCT_REDIRECTS } from './redirects';
import { industryPages } from '../data/industryPages';

/**
 * Every public, indexable page. The sitemap and the build-time pre-render both use
 * this list, so a page can't be in one and missing from the other.
 * Hidden sections (Applications, News, retired PCD families) are deliberately absent.
 */
export function publicRoutes(): string[] {
  const fixed = ['/', '/about', '/products', '/services', '/contact', '/faq', '/privacy', '/terms', '/products/pcd/pcd-tooling', '/products/pcd/pcd-technology', '/industries', '/tool-finder'];
  return [...new Set([
    ...fixed,
    ...industryPages.map(page => `/industries/${page.slug}`),
    ...categories.flatMap(category => category.id === 'pcd' ? [`/products/${category.id}`] : [
      `/products/${category.id}`,
      ...category.subcategories.map(family => `/products/${category.id}/${family.id}`),
    ]),
    ...products.filter(product => product.category !== 'pcd').map(product => `/products/${product.slug}`).filter(path => !PRODUCT_REDIRECTS[path]),
  ])];
}
