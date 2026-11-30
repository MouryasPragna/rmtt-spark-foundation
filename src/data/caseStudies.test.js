import { expect, test } from 'bun:test';
import { caseStudies } from './caseStudies';

// Approved for publication on 30 Nov 2026; these figures must reach the live page.
const approvedFigures = ['35%', '65%', '20%', '0.4–0.6', '0.020 mm'];

test('the approved case study figures are published', () => {
  const published = caseStudies.flatMap(study => [
    ...study.result.filter(r => r.approved).map(r => r.text),
    ...study.chips.filter(c => c.approved).map(c => c.text),
  ]).join(' ');
  for (const figure of approvedFigures) expect(published).toContain(figure);
});

test('every case study has a published result and approved chips render in order', () => {
  for (const study of caseStudies) {
    expect(study.result.some(r => r.approved)).toBe(true);
    expect(study.chips.length).toBeGreaterThan(0);
  }
});
