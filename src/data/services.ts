// MAPAL services information pattern: titled service blocks, placeholders where no
// approved commitment exists yet. Shared by the Home services section and the
// Technology & services page so both render the same approved copy.
import engineeringPhoto from '../assets/svc-engineering.webp';
import customPhoto from '../assets/svc-custom.webp';
import regrindingPhoto from '../assets/svc-regrinding.webp';
import quotePhoto from '../assets/svc-quote.webp';

export interface ServiceBlock {
  id: string;
  title: string;
  body: string;
  pending: boolean;
  /** Client studio photograph on the shared studio backdrop, shown beside the text (1500×1000). */
  image: string;
  imageAlt: string;
}

export const serviceBlocks: ServiceBlock[] = [
  {
    id: 'engineering',
    image: engineeringPhoto,
    imageAlt: 'Five RIDDHI PCD tools on HSK and flange holders, each engineered for a different application',
    title: 'Application engineering',
    body: 'You share the part drawing, material, machine type and cycle requirements. We analyse and design the optimal tool geometry, applying Design for Manufacturability to balance performance and cost.',
    pending: false,
  },
  {
    id: 'custom',
    image: customPhoto,
    imageAlt: 'A RIDDHI special form PCD tool with stepped cutting edges on a parallel shank',
    title: 'Custom solutions',
    body: 'Special machining tasks require special tools — custom tools are individually tailored to the customer’s requirements.',
    pending: false,
  },
  {
    id: 'reconditioning',
    image: regrindingPhoto,
    imageAlt: 'A RIDDHI solid carbide step drill with a coated cutting head',
    title: 'Regrinding & reconditioning',
    // Same approved line as the Home hero "Regrinding & Reconditioning" slide.
    body: 'Worn solid carbide, PCD and brazed tools reground and reconditioned to restore cutting geometry and extend tool life.',
    pending: false,
  },
  {
    id: 'quote',
    image: quotePhoto,
    imageAlt: 'Two identical RIDDHI PCD tools on HSK holders',
    title: 'Quote & delivery',
    // Approved FAQ answer ("What happens after I send an enquiry?"), first two sentences.
    body: 'Our engineers review your application requirements and send a technical proposal with the recommended tool design and pricing. Sample tools are then made for your approval before the full production order.',
    pending: false,
  },
];
