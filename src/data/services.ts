// MAPAL services information pattern: titled service blocks, placeholders where no
// approved commitment exists yet. Shared by the Home services section and the
// Technology & services page so both render the same approved copy.
export interface ServiceBlock {
  id: string;
  title: string;
  body: string;
  pending: boolean;
}

export const serviceBlocks: ServiceBlock[] = [
  {
    id: 'engineering',
    title: 'Application engineering',
    body: 'You share the part drawing, material, machine type and cycle requirements. We analyse and design the optimal tool geometry, applying Design for Manufacturability to balance performance and cost.',
    pending: false,
  },
  {
    id: 'custom',
    title: 'Custom solutions',
    body: 'Special machining tasks require special tools — custom tools are individually tailored to the customer’s requirements.',
    pending: false,
  },
  {
    id: 'reconditioning',
    title: 'Regrinding & reconditioning',
    // Same approved line as the Home hero "Regrinding & Reconditioning" slide.
    body: 'Worn solid carbide, PCD and brazed tools reground and reconditioned to restore cutting geometry and extend tool life.',
    pending: false,
  },
  {
    id: 'quote',
    title: 'Quote & delivery',
    // Approved FAQ answer ("What happens after I send an enquiry?"), first two sentences.
    body: 'Our engineers review your application requirements and send a technical proposal with the recommended tool design and pricing. Sample tools are then made for your approval before the full production order.',
    pending: false,
  },
];
