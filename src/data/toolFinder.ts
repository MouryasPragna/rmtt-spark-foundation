/*
 * Tool finder (/tool-finder). Each result is one existing page. Operations per page and the
 * visitor-facing material groups were approved by the client on 1 Dec 2026 (the review tables).
 * Materials and industries come from the product records (`products.ts`) so the finder stays in
 * step with the product pages; tools whose records list no materials are made to the customer's
 * requirements and are shown for every material choice under that label (client decision).
 */
import { products } from './products';
import { categories } from '../pages/productsData';
import { rangePhotos } from './rangePhotos';
import { productPath } from '../lib/redirects';

export const OPERATIONS = [
  { id: 'milling', label: 'Milling' },
  { id: 'drilling', label: 'Drilling' },
  { id: 'reaming', label: 'Reaming' },
  { id: 'boring', label: 'Boring' },
  { id: 'form', label: 'Form / profile machining' },
  { id: 'combination', label: 'Several operations in one tool' },
  { id: 'special', label: 'Custom / special tool' },
] as const;
export type OperationId = (typeof OPERATIONS)[number]['id'];

export const MATERIAL_GROUPS = [
  { id: 'aluminium', label: 'Aluminium', terms: ['aluminium', 'aluminium alloys', 'aerospace aluminium alloys'] },
  { id: 'cast-iron', label: 'Cast iron', terms: ['grey cast iron', 'nodular iron', 'nodular cast iron'] },
  { id: 'steel', label: 'Steel', terms: ['alloyed steel', 'ph steel', 'ph steels'] },
  { id: 'stainless', label: 'Stainless steel', terms: ['stainless steel'] },
  { id: 'titanium', label: 'Titanium', terms: ['titanium', 'titanium alloys'] },
  { id: 'inconel', label: 'Inconel', terms: ['inconel'] },
] as const;
export type MaterialId = (typeof MATERIAL_GROUPS)[number]['id'];
/** "other" = not sure / other material: every result for the operation. */
export type MaterialChoice = MaterialId | 'other';

export type FinderEntry = {
  href: string;
  title: string;
  text: string;
  image?: string;
  imageAlt: string;
  backdrop?: string;
  operations: OperationId[];
  /** Material groups the page's products cut; empty = made to the customer's requirements. */
  materials: MaterialId[];
  industries: string[];
};

function groupsOf(materials: string[]): MaterialId[] {
  const lower = materials.map(material => material.toLowerCase());
  return MATERIAL_GROUPS.filter(group => group.terms.some(term => lower.includes(term))).map(group => group.id);
}

function fromProducts(slugs: string[]) {
  const list = products.filter(product => slugs.includes(product.slug));
  return {
    materials: groupsOf(list.flatMap(product => product.materials)),
    industries: [...new Set(list.flatMap(product => product.industries))],
  };
}

const solidCarbide = categories.find(cat => cat.id === 'solid-carbide');
const family = (id: string) => solidCarbide?.subcategories.find(sub => sub.id === id);
const product = (slug: string) => products.find(item => item.slug === slug);
const brazed = categories.find(cat => cat.id === 'brazed');

function scFamily(id: string, slug: string, operations: OperationId[]): FinderEntry {
  const sub = family(id);
  return {
    href: `/products/solid-carbide/${id}`,
    title: sub?.title ?? id,
    text: sub?.blurb ?? '',
    image: sub?.cardImage,
    imageAlt: sub?.cardImageAlt ?? sub?.title ?? id,
    operations,
    ...fromProducts([slug]),
  };
}

function productEntry(slug: string, operations: OperationId[]): FinderEntry {
  const item = product(slug);
  return {
    href: productPath(slug),
    title: item?.name ?? slug,
    text: item?.description ?? '',
    image: item?.image,
    imageAlt: item?.name ?? slug,
    operations,
    ...fromProducts([slug]),
  };
}

const PCD_RANGE = ['pcd-cutting-tool-construction', 'pcd-boring-tool', 'pcd-finish-boring-tool', 'pcd-step-boring-tool', 'pcd-reamer', 'pcd-milling-tool', 'pcd-tool-range'];

export const finderEntries: FinderEntry[] = [
  scFamily('sc-end-mills', 'finishing-application-solid-carbide-endmill', ['milling']),
  scFamily('sc-reamers', 'solid-carbide-reamers', ['reaming']),
  scFamily('sc-drills', 'solid-carbide-drills', ['drilling']),
  {
    href: '/products/pcd/pcd-tooling',
    title: 'PCD Tool Solutions',
    text: categories.find(cat => cat.id === 'pcd')?.intro ?? '',
    image: rangePhotos.pcd.src,
    imageAlt: rangePhotos.pcd.alt,
    backdrop: rangePhotos.pcd.backdrop,
    operations: ['drilling', 'milling', 'reaming', 'boring'],
    ...fromProducts(PCD_RANGE),
  },
  productEntry('pcd-combination-tool', ['combination']),
  productEntry('pcd-form-tool', ['form']),
  productEntry('pcd-special-tool', ['special']),
  {
    href: '/products/brazed',
    title: 'Brazed Carbide Tools',
    text: brazed?.featured?.blurb ?? '',
    image: rangePhotos.brazed.src,
    imageAlt: rangePhotos.brazed.alt,
    backdrop: rangePhotos.brazed.backdrop,
    // Reamers, T-slot milling cutters, lugged drills, stepped and form tools (approved "Our solutions").
    operations: ['reaming', 'milling', 'drilling', 'form'],
    materials: [],
    industries: [],
  },
  productEntry('brazed-carbide-form-tool', ['form']),
  productEntry('stepped-special-tool', ['special']),
  productEntry('special-carbide-tool', ['special']),
];

export type FinderQuery = { op?: OperationId; material?: MaterialChoice; industry?: string };

/** Reads only known values from the address bar; anything else is ignored. */
export function parseQuery(params: URLSearchParams, industryLabels: readonly string[]): FinderQuery {
  const op = OPERATIONS.find(item => item.id === params.get('op'))?.id;
  const rawMaterial = params.get('material');
  const material = rawMaterial === 'other' ? 'other' : MATERIAL_GROUPS.find(item => item.id === rawMaterial)?.id;
  const industry = industryLabels.find(label => label === params.get('industry'));
  return { op, material, industry };
}

/**
 * Results for a query. `matches`: pages whose products cut the chosen material (any material when
 * "other" or none is chosen) and, if an industry is chosen, are tagged for it. `madeToOrder`: pages
 * with no materials listed, shown for every material choice; they have no industry tags, so they are
 * shown whatever industry is chosen.
 */
export function findTools(query: FinderQuery): { matches: FinderEntry[]; madeToOrder: FinderEntry[] } {
  const byOp = finderEntries.filter(entry => !query.op || entry.operations.includes(query.op));
  const listed = byOp.filter(entry => entry.materials.length > 0);
  const matches = listed.filter(entry =>
    (!query.material || query.material === 'other' || entry.materials.includes(query.material))
    && (!query.industry || entry.industries.includes(query.industry)));
  const madeToOrder = byOp.filter(entry => entry.materials.length === 0);
  return { matches, madeToOrder };
}

/** Text for the enquiry form when a visitor sends a drawing from the finder. */
export function enquiryHref(query: FinderQuery): string {
  const params = new URLSearchParams();
  const op = OPERATIONS.find(item => item.id === query.op);
  const material = MATERIAL_GROUPS.find(item => item.id === query.material);
  if (op) params.set('tool', op.label);
  if (material) params.set('material', material.label);
  if (query.industry) params.set('industry', query.industry);
  const search = params.toString();
  return `/contact${search ? `?${search}` : ''}#enquiry`;
}
