/*
 * Services page case studies. Copy comes word for word from "RMTT Services Page – Case Studies
 * Content" (built from the client's KAIZEN case 1 and case 2 sheets). Nothing here is invented.
 *
 * Approval rules from that document (section 6):
 * - The customer stays anonymous; team names and dates are left out on purpose.
 * - The figures 35%, 65%, 20%, 0.4–0.6 Ra and 0.020 mm are internal Kaizen claims awaiting client
 *   approval. Chips and result sentences that carry them are marked `approved: true` and render only
 *   as "Client approval pending" (development and VITE_SHOW_PENDING builds), never on the live site.
 *   Set `approved: true` once the client confirms a figure is public.
 * - No lead-time figure until the client gives one (the sheets disagree).
 * - Photos (client-supplied, about 500–690px wide): cleaned up for the site — denoised, 2× upscaled,
 *   the three loose tool shots cut out onto the studio backdrop used by the product range photos (the
 *   warm table cast on case 1 "before" neutralised), the on-machine shot kept in its setting. All share
 *   one 3:1 frame (1500×500 WebP). A photo without `src` shows PhotoPlaceholder in previews only.
 */
import case1Before from '../assets/case1-before.webp';
import case1After from '../assets/case1-after.webp';
import case2Before from '../assets/case2-before.webp';
import case2After from '../assets/case2-after.webp';
/** `count`: the figure inside `text` that counts up when the card scrolls into view (optional). */
export type Approvable = { text: string; approved: boolean; count?: string };
export type CasePhoto = { src?: string; alt: string };

export type CaseStudy = {
  id: string;
  /** Short label for the case study tab (from the title). */
  tabLabel: string;
  tag: string;
  title: string;
  challenge: string;
  solution: string;
  /** Result sentences in order; unapproved ones carry figures awaiting client approval. */
  result: Approvable[];
  chips: Approvable[];
  customerBenefit: string;
  relatedLink: { to: string; label: string };
  images: { before: CasePhoto; after: CasePhoto };
};

export const caseStudiesSection = {
  heading: 'Case studies',
  intro:
    "Real problems from our own shop floor and our customers' production lines. Each one shows how our tooling and process engineering turned a cost, quality or lead-time problem into a result that could be measured.",
  cta: { label: 'Have a similar challenge? Talk to our engineers', to: '/contact' },
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'pcd-end-mill',
    tabLabel: 'Re-tippable PCD end mill',
    tag: 'PCD tooling · Cost reduction',
    title: 'A re-tippable PCD end mill in place of solid carbide',
    challenge:
      'The cost of solid carbide was rising steadily. A customer was machining with a solid carbide end mill (D32, 210 mm overall length) that could not be reused once worn, so every tool was a full replacement cost.',
    solution:
      'Our team designed a D35 PCD end mill with a 110 mm flute length and staggered PCD cutting edges. It has an integral HSK-A63 shank and a new Bi-Helix geometry. Because the PCD edges are tipped onto a reusable body, the tool can be re-tipped instead of replaced.',
    result: [
      { text: "The tool was designed and manufactured in a single attempt and then proved at the customer's site.", approved: true },
      { text: 'The customer ran 20% higher cutting parameters, and surface finish improved from 0.8–1 Ra to 0.4–0.6 Ra.', approved: true },
    ],
    chips: [
      { text: '35% lower basic tool cost', approved: true, count: '35%' },
      { text: '65% lower cost per component', approved: true, count: '65%' },
      { text: '20% higher cutting parameters', approved: true, count: '20%' },
      { text: 'Surface finish 0.4–0.6 Ra (from 0.8–1 Ra)', approved: true },
      { text: 'Re-tippable, reusable tool body', approved: true },
    ],
    customerBenefit: 'A sharp drop in tool cost and cost per component, with a reusable product.',
    relatedLink: { to: '/products/pcd', label: 'PCD tools' },
    images: {
      before: { src: case1Before, alt: 'Solid carbide end mill with dark coating, the tool the customer was using' },
      after: { src: case1After, alt: 'PCD end mill with staggered PCD edges and integral HSK-A63 shank' },
    },
  },
  {
    id: 'long-bore-reamer',
    tabLabel: '450 mm long bore reaming',
    tag: 'Reaming · Quality and lead time',
    title: 'Reaming a 450 mm long bore to H8 in a single pass',
    challenge:
      'The customer needed a 450 mm long bore, Ø36 with H8 tolerance and 0.050 mm straightness. At a length-to-diameter ratio above 12×, size was not being achieved, components needed repeated rework, and lead times were long.',
    solution:
      'We designed a two-tool concept: a pilot tool followed by a long reamer. The reamer was developed on an existing machine with more than 0.1 mm run-out, using run-out compensation so the cutting action, not the machine, achieved the size and quality.',
    result: [
      { text: 'The long reamer produced Ø36 H8 with 0.020 mm straightness (against the 0.050 mm requirement) in a single pass.', approved: true },
      { text: 'The customer got a first-time-OK component with no rework and a shorter lead time.', approved: true },
    ],
    chips: [
      { text: 'Ø36 H8 in one pass', approved: true },
      { text: '0.020 mm straightness (requirement 0.050 mm)', approved: true, count: '0.020 mm' },
      { text: 'No rework, no rejection', approved: true },
      { text: 'Shorter lead time', approved: true },
    ],
    customerBenefit: 'Quality in a single pass, no rework and no rejection, and faster delivery.',
    relatedLink: { to: '/products/solid-carbide/sc-reamers', label: 'Reamers' },
    images: {
      before: { src: case2Before, alt: 'Long reamer with pilot tool before run-out compensation' },
      after: { src: case2After, alt: 'Long reamer with run-out compensation mounted on the machine' },
    },
  },
];
