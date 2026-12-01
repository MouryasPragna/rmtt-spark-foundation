import { products } from '../data/products';
import { categories } from '../pages/productsData';
import { getNewsById } from '../data/news';
import { siteConfig } from './siteConfig';
import { INDUSTRIES_META_DESCRIPTION, industryPages } from '../data/industryPages';

const pages: Record<string, [string, string]> = {
  '/': ['Precision cutting tools', 'Riddhi Machine Tool Technology manufactures solid carbide, PCD and brazed carbide cutting tools in Bengaluru.'],
  '/products': ['Product range', 'Explore solid carbide, PCD, brazed carbide and specialized cutting tools for milling, drilling, reaming and precision boring.'],
  '/products/pcd/pcd-technology': ['PCD Tooling Technology', 'PCD material and manufacturing technology — wire EDM, lapping, grinding, brazing and pocket seats, with the anatomy of an RMTT PCD tool.'],
  '/about': ['About Riddhi', 'Discover Riddhi Machine Tool Technology, our journey and manufacturing equipment.'],
  '/applications': ['Applications', 'Explore cutting tool applications for automotive, aerospace and precision machining.'],
  '/services': ['Technology & services', 'Application engineering, custom solutions and the SAACKE, VOLLMER and Walter Helicheck equipment behind our tools.'],
  '/news': ['News & Articles', 'Company news and technical articles on cutting tools from Riddhi Machine Tool Technology.'],
  '/tool-finder': ['Tool finder', 'Find the right RIDDHI cutting tool: choose milling, drilling, reaming or boring and your workpiece material to see solid carbide, PCD and brazed tools.'],
  '/industries': ['Industries', INDUSTRIES_META_DESCRIPTION],
  ...Object.fromEntries(industryPages.map(page => [`/industries/${page.slug}`, [`${page.label} cutting tools`, page.metaDescription] as [string, string]])),
  '/contact': ['Contact us', 'Contact Riddhi Machine Tool Technology to discuss your tooling requirements and download the product catalogue.'],
};

/**
 * Search titles and descriptions written for pages whose data text is too short or too long for
 * a search snippet (aim: 120–160 characters). A null title keeps the page's own title.
 */
const overrides: Record<string, [string | null, string]> = {
  // Search snippets only (1 Dec 2026): page text is unchanged.
  "/": [null, "Riddhi Machine Tool Technology makes solid carbide, PCD and brazed carbide cutting tools in Bengaluru for automotive, aerospace and precision engineering."],
  "/about": [null, "About Riddhi Machine Tool Technology: a Bengaluru manufacturer of solid carbide and PCD cutting tools for automotive, aerospace and precision engineering."],
  "/contact": [null, "Contact Riddhi Machine Tool Technology in Bengaluru to discuss your tooling requirements: send your drawing, call, email or message us on WhatsApp."],
  "/services": [null, "Application engineering, custom solutions and case studies, backed by SAACKE 5-axis grinding, VOLLMER EDM and Walter Helicheck measurement in Bengaluru."],
  "/products/specialized": [null, "RIDDHI specialized solutions: combination, form and stepped special tools in PCD and brazed carbide, manufactured to customer-specific requirements."],
  "/products/brazed-carbide-form-tool": [null, "RIDDHI brazed carbide form tool: profiled carbide tips brazed to a heat-treated steel body and ground to the required form on 5-axis CNC equipment."],
  "/products/special-carbide-tool": [null, "RIDDHI special carbide tool: an application-engineered brazed tool manufactured in Bengaluru to customer-specific component and process requirements."],
  "/products/pcd-form-tool": [null, "RIDDHI PCD form tool: purpose-designed PCD form geometry for accurate profiles and long machining cycles on aluminium parts, made in Bengaluru."],
  "/products/pcd-special-tool": [null, "RIDDHI PCD special tool: a custom PCD cutting solution for aluminium machining, manufactured in Bengaluru to the component and process requirements."],
  "/products/stepped-special-tool": [null, "RIDDHI stepped special tool: a brazed carbide tool with stepped geometry, made in Bengaluru to suit the required machining sequence and component."],
  "/products/pcd/pcd-tooling": ["PCD Tool Solutions", "Application-based PCD drilling, milling, reaming and boring tools for aluminium machining, designed and manufactured by RIDDHI in Bengaluru."],
  "/products/solid-carbide/sc-end-mills": ["Solid Carbide End Mills", "RIDDHI solid carbide end mills, 2–32 mm with 2–6 flutes: multi-helix, edge-honed and coated for steel, cast iron, titanium, Inconel and aluminium."],
  "/products/solid-carbide/sc-reamers": ["Solid Carbide Reamers", "RIDDHI solid carbide reamers, 2–32 mm, with internal coolant and H6/H7 tolerances for precision bores in cast iron, steel, titanium and Inconel."],
  "/products/solid-carbide/sc-drills": ["Solid Carbide Drills & Step Drills", "RIDDHI solid carbide drills and step drills, 2–25 mm, with internal coolant from 4 mm, for cast iron, steels, titanium and aerospace aluminium."],
  "/products/brazed": [null, "RIDDHI brazed carbide-tipped tools: solid carbide performance at lower tool cost, with heat-treated steel bodies and 5-axis ground cutting edges."],
  "/faq": ["Frequently asked questions", "Answers about RIDDHI solid carbide, PCD and brazed carbide tools: sizes, materials, coatings, inspection and how to send an enquiry."],
  "/privacy": ["Privacy Policy", "How Riddhi Machine Tool Technology collects, uses and protects personal data sent through this website, and how to exercise your rights."],
  "/terms": ["Terms of Use", "Terms for using the Riddhi Machine Tool Technology website: product information, quotations, intellectual property, links and liability."],
};

export const SITE_NAME = 'Riddhi Machine Tool Technology';

/** One trailing-slash-free form per page, used for canonical URLs. */
export function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function canonicalUrl(pathname: string): string {
  const path = normalizePath(pathname);
  return `${siteConfig.siteUrl}${path === '/' ? '/' : path}`;
}

/** Title and description for a route. Shared by the browser (RouteMeta) and the build-time pre-render. */
export function getRouteMeta(pathname: string): { title: string; description: string } {
  const path = normalizePath(pathname);
  const segments = path.split('/').filter(Boolean);
  const isFamily = /^\/products\/[^/]+\/[^/]+$/.test(path);
  const id = /^\/products\/[^/]+$/.test(path) ? segments[1] : undefined;
  const product = products.find(tool => tool.slug === id);
  const category = categories.find(cat => cat.id === id);
  const article = /^\/news\/[^/]+$/.test(path) ? getNewsById(segments[1]) : undefined;
  const family = isFamily ? categories.find(cat => cat.id === segments[1])?.subcategories.find(sub => sub.id === segments[2]) : undefined;
  const [title, description] = article ? [article.title, article.summary]
    : product ? [product.name, product.description]
    : family ? [family.title, family.blurb]
    : category ? [category.label, category.intro]
    : pages[path] || ['Page not found', 'Explore Riddhi Machine Tool Technology cutting tools.'];
  const override = overrides[path];
  return override ? { title: override[0] ?? title, description: override[1] } : { title, description };
}

/** LocalBusiness structured data built only from details already published on the site. */
export function localBusinessJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    url: `${siteConfig.siteUrl}/`,
    logo: `${siteConfig.siteUrl}/1.png`,
    image: `${siteConfig.siteUrl}/1.png`,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560082',
      addressCountry: 'IN',
    },
    sameAs: [siteConfig.linkedin],
  };
}
