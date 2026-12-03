/*
 * Industry pages (/industries/<slug>). Only industries with approved content get a page and a card on
 * /industries; the others from `industries.ts` are not shown there until the client supplies their copy
 * (2–3 sentences, the products used, a photo if available). Add an entry here and the page, route,
 * sitemap and links follow.
 *
 * Every sentence below is copied from approved site copy; its source is noted. The tool cards and
 * materials list are derived from the products tagged with the industry in `products.ts`.
 */
import { products, type Product } from './products';
import { categories } from '../pages/productsData';
import { productPath } from '../lib/redirects';
import { rangePhotos } from './rangePhotos';
import throttleTool from '../assets/automotive-throttle-tool.webp';

export type IndustryPage = {
  slug: string;
  /** Must match a label in `industries.ts` and the `industries` tags in `products.ts`. */
  label: string;
  heroImage: string;
  heroAlt: string;
  heroFocus?: string;
  /** One approved sentence under the h1. */
  heroLine: string;
  /** Approved paragraphs for the introduction. */
  intro: string[];
  /** Optional featured tool photo; the caption is only what is engraved on the tool. */
  featured?: { src: string; alt: string; title: string; caption: string };
  /** Optional approved highlight block with a link to the tool it describes. */
  highlight?: { title: string; body: string; link: { to: string; label: string } };
  metaDescription: string;
};

// Source: PCD Tools page intro / `pcd-tool-range` description.
const PCD_ALUMINIUM =
  'PCD (Polycrystalline Diamond) tools are the top choice for highly productive machining of aluminium parts in the automotive and aerospace industries.';
// Source: Solid Carbide Reamers description.
const PRECISION_BORES =
  'We are highly specialised in developing our know-how and have established niche areas in machining precision bores in the automotive and aerospace industries.';
// Source: Solid Carbide Reamers description.
const REAMING_MATERIALS =
  'Our reaming solutions are widely deployed where critical bore tolerances and tight geometrical accuracy are required for workpiece materials like grey cast iron, nodular iron, alloyed steel, and stainless steel, as well as advanced materials like titanium and Inconel.';
// Source: Solid Carbide competence page, "For every workpiece material".
const ADVANCED_MATERIALS =
  'Along with tools for machining steel, stainless steel, cast iron and aluminium, the programme includes geometries for titanium, Inconel and aerospace aluminium alloys.';
// Source: Solid Carbide Drills description (third paragraph).
const AEROSPACE_DRILLING =
  'We have a specific design suitable for aerospace aluminium alloy because of the low silicon content in this particular material; drilling is always challenging due to long chips and the built-up edge effect on the drilling point cutting edge. We avoid this phenomenon with our specific rake design, together with high gloss polish fluted design, adapting helical flutes together with internal coolant supply.';

const base = import.meta.env.BASE_URL;

export const industryPages: IndustryPage[] = [
  {
    slug: 'automotive',
    label: 'Automotive',
    heroImage: `${base}images/hero/automotive-hero.webp`,
    heroAlt: 'A tool shank being ground under coolant on a grinding machine at the RIDDHI facility',
    heroFocus: '55% 50%',
    heroLine: PCD_ALUMINIUM,
    intro: [PRECISION_BORES, REAMING_MATERIALS],
    featured: {
      src: throttleTool,
      alt: 'RIDDHI tool RDH70-0423 on its flange holder, engraved TLG-2028 (Throttle Body)',
      title: 'A tool for a throttle body',
      caption: 'RIDDHI RDH70-0423, engraved TLG-2028 (Throttle Body).',
    },
    metaDescription:
      'RIDDHI cutting tools for automotive machining: PCD tools for aluminium parts, solid carbide reamers for precision bores and special PCD tools.',
  },
  {
    slug: 'aerospace',
    label: 'Aerospace',
    heroImage: `${base}images/hero/aerospace-hero.webp`,
    heroAlt: 'A solid carbide end mill clamped in the dielectric tank of an EDM machine at the RIDDHI facility',
    heroFocus: '50% 40%',
    heroLine: PRECISION_BORES,
    intro: [ADVANCED_MATERIALS, PCD_ALUMINIUM],
    highlight: {
      title: 'Drilling aerospace aluminium alloys',
      body: AEROSPACE_DRILLING,
      link: { to: '/products/solid-carbide/sc-drills', label: 'Drills & Step Drills' },
    },
    metaDescription:
      'RIDDHI cutting tools for aerospace machining: PCD tools for aluminium parts, solid carbide drills and reamers for titanium, Inconel and aerospace alloys.',
  },
];

export const INDUSTRIES_META_DESCRIPTION =
  'Riddhi Machine Tool Technology cutting tools for automotive and aerospace machining: PCD tools for aluminium, solid carbide drills and reamers.';

export function industryPage(slug: string | undefined): IndustryPage | undefined {
  return industryPages.find(page => page.slug === slug);
}

export type IndustryTool = {
  href: string;
  title: string;
  text: string;
  image?: string;
  imageAlt: string;
  backdrop?: string;
};

/**
 * Where each tagged product is shown on the site, one card per destination: Solid Carbide products
 * → their family page, PCD products → PCD Tool Solutions (their own pages are not public),
 * Specialized products → their product page.
 */
function toolFor(product: Product): IndustryTool | undefined {
  if (product.category === 'solid-carbide') {
    const family = categories.find(cat => cat.id === 'solid-carbide')?.subcategories.find(sub => sub.id === product.subcategory);
    if (!family) return undefined;
    return {
      href: `/products/solid-carbide/${family.id}`,
      title: family.title,
      text: family.blurb,
      image: family.cardImage,
      imageAlt: family.cardImageAlt ?? family.title,
    };
  }
  if (product.category === 'pcd') {
    const pcd = categories.find(cat => cat.id === 'pcd');
    return {
      href: '/products/pcd#pcd-tooling',
      title: 'PCD Tool Solutions',
      text: pcd?.intro ?? '',
      image: rangePhotos.pcd.src,
      imageAlt: rangePhotos.pcd.alt,
      backdrop: rangePhotos.pcd.backdrop,
    };
  }
  return {
    href: productPath(product.slug),
    title: product.name,
    text: product.description,
    image: product.image,
    imageAlt: product.name,
  };
}

export function industryTools(label: string): IndustryTool[] {
  const seen = new Map<string, IndustryTool>();
  for (const product of products) {
    if (!product.industries.includes(label)) continue;
    const tool = toolFor(product);
    if (tool && !seen.has(tool.href)) seen.set(tool.href, tool);
  }
  return [...seen.values()];
}

/** Workpiece materials of the tagged products, de-duplicated (case and plural ignored). */
export function industryMaterials(label: string): string[] {
  const seen = new Map<string, string>();
  for (const product of products) {
    if (!product.industries.includes(label)) continue;
    for (const material of product.materials) {
      const key = material.toLowerCase().replace(/s$/, '');
      if (!seen.has(key)) seen.set(key, material);
    }
  }
  return [...seen.values()];
}
