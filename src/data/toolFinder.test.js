import { describe, expect, test } from 'bun:test';
import { finderEntries, findTools, parseQuery, enquiryHref, OPERATIONS, MATERIAL_GROUPS } from './toolFinder';
import { publicRoutes } from '../lib/publicRoutes';
import { industryNames } from './industries';

describe('tool finder', () => {
  test('every result links to a public page', () => {
    const routes = publicRoutes();
    expect(routes).toContain('/tool-finder');
    for (const entry of finderEntries) {
      expect(routes).toContain(entry.href.split('#')[0]); // a #section link goes to that page
      expect(entry.operations.length).toBeGreaterThan(0);
      for (const op of entry.operations) expect(OPERATIONS.some(item => item.id === op)).toBe(true);
    }
  });
  test('approved table: reaming + titanium → Reamers; aluminium milling → PCD', () => {
    const reaming = findTools({ op: 'reaming', material: 'titanium' }).matches.map(e => e.href);
    expect(reaming).toEqual(['/products/solid-carbide/sc-reamers']);
    const alu = findTools({ op: 'milling', material: 'aluminium' }).matches.map(e => e.href);
    expect(alu).toContain('/products/pcd#pcd-tooling');
    expect(alu).toContain('/products/solid-carbide/sc-end-mills');
  });
  test('tools without materials show for every material choice', () => {
    for (const group of MATERIAL_GROUPS) {
      const made = findTools({ op: 'reaming', material: group.id }).madeToOrder.map(e => e.href);
      expect(made).toContain('/products/brazed');
    }
    expect(findTools({ op: 'special', material: 'inconel', industry: 'Aerospace' }).madeToOrder.length).toBeGreaterThan(0);
  });
  test('industry filter uses product tags', () => {
    const drills = findTools({ op: 'drilling', industry: 'Automotive' }).matches.map(e => e.href);
    expect(drills).not.toContain('/products/solid-carbide/sc-drills');
    expect(drills).toContain('/products/pcd#pcd-tooling');
  });
  test('only known values are read from the address bar', () => {
    const q = parseQuery(new URLSearchParams('op=<script>&material=steel&industry=Mars'), industryNames);
    expect(q).toEqual({ op: undefined, material: 'steel', industry: undefined });
    expect(enquiryHref({ op: 'boring', material: 'aluminium', industry: 'Automotive' })).toBe('/contact?tool=Boring&material=Aluminium&industry=Automotive#enquiry');
  });
});
