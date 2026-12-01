import { Car, Plane, Shield, Zap, Wrench, Droplets } from 'lucide-react';

// Industry presentation from the company's FINAL deck; not product assignments.
export const industries = [
  { label: 'Automotive', icon: Car, page: 'automotive' },
  { label: 'Aerospace', icon: Plane, page: 'aerospace' },
  { label: 'Defence', icon: Shield },
  { label: 'Energy', icon: Zap },
  { label: 'General Engineering', icon: Wrench },
  { label: 'Hydraulic', icon: Droplets },
] as const;

/** Link to an industry's own page (only industries with approved content have one; see industryPages.ts). */
export function industryHref(label: string): string | undefined {
  const entry = industries.find(industry => industry.label === label);
  return entry && 'page' in entry ? `/industries/${entry.page}` : undefined;
}

export const industryNames = industries.map(industry => industry.label);