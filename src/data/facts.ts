import { categories } from '../pages/productsData';

const PRODUCT_FAMILIES = categories.filter(category => category.id !== 'specialized').length;
import { industries } from './industries';

/**
 * Key facts, all taken from the site's own copy: founding and milestone years (About journey),
 * the three product families, the industries list and the 5-axis grinding capability. Shared by the
 * About facts grid and the Home numbers band. `count` is the part that counts up on scroll
 * (years stay static).
 */
export const facts: { value: string; label: string; count?: string }[] = [
  { value: '2013', label: 'Founded in Bengaluru' },
  { value: '2017', label: 'Manufacturing since' },
  // The three tool technologies: solid carbide, PCD and brazed carbide (specialized solutions are built on them).
  { value: String(PRODUCT_FAMILIES), label: 'Product families', count: String(PRODUCT_FAMILIES) },
  { value: String(industries.length), label: 'Industries served', count: String(industries.length) },
  { value: '5-axis', label: 'CNC tool grinding', count: '5' },
];
