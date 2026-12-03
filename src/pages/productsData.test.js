import { describe, expect, test } from 'bun:test';
import { categories, productNavigation } from './productsData';
import { publicRoutes } from '../lib/publicRoutes';

describe('MAPAL-pattern competence data', () => {
  test('product navigation has four destinations and every nested link is a real page in its area', () => {
    const routes = new Set(publicRoutes());
    expect(productNavigation.map(area => area.href)).toEqual(['/products/solid-carbide', '/products/pcd', '/products/brazed', '/products/specialized']);
    for (const area of productNavigation) {
      const category = categories.find(item => area.href === `/products/${item.id}`);
      expect(category).toBeDefined();
      for (const family of area.families) {
        expect(family.href.startsWith(`${area.href}/`) || family.href.startsWith(`${area.href}#`)).toBe(true);
        expect(routes.has(family.href.split('#')[0])).toBe(true);
      }
    }
  });
  test('Solid Carbide second-level navigation lists the three families by their page titles', () => {
    expect(productNavigation.find(area => area.href === '/products/solid-carbide')?.families).toEqual([
      { label: 'End Mills', href: '/products/solid-carbide/sc-end-mills' },
      { label: 'Reamers', href: '/products/solid-carbide/sc-reamers' },
      { label: 'Drills & Step Drills', href: '/products/solid-carbide/sc-drills' },
    ]);
  });
  test('Brazed Carbide is a single page: no families, and the approved story with five solutions', () => {
    expect(productNavigation.find(area => area.href === '/products/brazed')?.families).toEqual([]);
    const brazed = categories.find(category => category.id === 'brazed');
    expect(brazed?.subcategories).toEqual([]);
    expect(brazed?.story?.heading).toBe('Solid Performance. Smarter Tooling');
    expect(brazed?.story?.solutions.items).toHaveLength(5);
  });
  test('the overview has exactly the four approved solution groups', () => {
    expect(categories.map(category => category.id)).toEqual(['solid-carbide', 'pcd', 'brazed', 'specialized']);
  });
  test('Solid Carbide contains End Milling, Reamers and Drills families', () => {
    expect(categories.find(category => category.id === 'solid-carbide')?.subcategories.map(family => family.id))
      .toEqual(['sc-end-mills', 'sc-reamers', 'sc-drills']);
  });
  test('every category defines the competence pattern: intro, featured example, capability blocks and families', () => {
    for (const cat of categories) {
      expect(cat.intro.length).toBeGreaterThan(0);
      if (cat.story) continue;
      expect(cat.intro2?.length).toBeGreaterThan(0);
      expect(cat.featured.blurb.length).toBeGreaterThan(0);
      expect(cat.featured.image.length).toBeGreaterThan(0);
      expect(cat.capabilities.length).toBeGreaterThanOrEqual(4);
      for (const sub of cat.subcategories) expect(sub.products.length).toBeGreaterThan(0);
    }
  });
  test('pending capability blocks carry no fabricated body copy', () => {
    for (const cat of categories) {
      for (const block of cat.capabilities) {
        if (block.pending) expect(block.body).toBe('');
        if (block.pendingNote) expect(block.body.length).toBeGreaterThan(0);
      }
    }
    // At least one capability site-wide still waits on client approval.
    expect(categories.some(cat => cat.capabilities.some(block => block.pending))).toBe(true);
  });
  test('featured examples link to a family page of the same category', () => {
    for (const cat of categories.filter(item => !item.story)) {
      expect(cat.featured.href.startsWith(`/products/${cat.id}/`)).toBe(true);
      expect(cat.subcategories.some(sub => cat.featured.href.endsWith(`/${sub.id}`))).toBe(true);
    }
  });
});
