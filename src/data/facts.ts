import { categories } from '../pages/productsData';
import { industries } from './industries';

/**
 * Key facts, all taken from the site's own copy: founding and milestone years (About journey),
 * the four product areas, the industries list and the 5-axis grinding capability. Shared by the
 * About facts grid and the Home numbers band. `count` is the part that counts up on scroll
 * (years stay static).
 */
export const facts: { value: string; label: string; count?: string }[] = [
  { value: '2013', label: 'Founded in Bengaluru' },
  { value: '2017', label: 'Manufacturing since' },
  { value: String(categories.length), label: 'Product families', count: String(categories.length) },
  { value: String(industries.length), label: 'Industries served', count: String(industries.length) },
  { value: '5-axis', label: 'CNC tool grinding', count: '5' },
];
