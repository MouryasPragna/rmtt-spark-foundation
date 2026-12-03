import { describe, expect, test } from 'bun:test';
import { industries, industryHref } from './industries';
import { industryPages, industryTools, industryMaterials } from './industryPages';
import { publicRoutes } from '../lib/publicRoutes';
import { products } from './products';

describe('industry pages', () => {
  test('every page matches an industry and is a public route', () => {
    for (const page of industryPages) {
      expect(industries.some(industry => industry.label === page.label)).toBe(true);
      expect(industryHref(page.label)).toBe(`/industries/${page.slug}`);
      expect(publicRoutes()).toContain(`/industries/${page.slug}`);
    }
    expect(publicRoutes()).toContain('/industries');
  });
  test('industries without a page have no link', () => {
    for (const industry of industries) {
      if (!industryPages.some(page => page.label === industry.label)) expect(industryHref(industry.label)).toBeUndefined();
    }
  });
  test('tool cards link to public pages and come from tagged products', () => {
    const routes = publicRoutes();
    for (const page of industryPages) {
      expect(products.some(product => product.industries.includes(page.label))).toBe(true);
      const tools = industryTools(page.label);
      expect(tools.length).toBeGreaterThan(0);
      for (const tool of tools) expect(routes).toContain(tool.href.split('#')[0]);
      if (page.highlight) expect(routes).toContain(page.highlight.link.to);
      expect(industryMaterials(page.label).length).toBeGreaterThan(0);
      expect(page.metaDescription.length).toBeGreaterThanOrEqual(120);
      expect(page.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });
});
