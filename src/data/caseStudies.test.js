import { expect, test } from 'bun:test';
import { caseStudies } from './caseStudies';

const pendingFigures = ['35%', '65%', '20%', '0.4–0.6', '0.020 mm'];

test('case studies publish none of the figures still awaiting client approval', () => {
  for (const study of caseStudies) {
    const published = [study.challenge, study.solution, study.customerBenefit,
      ...study.result.filter(r => r.approved).map(r => r.text),
      ...study.chips.filter(c => c.approved).map(c => c.text)].join(' ');
    for (const figure of pendingFigures) expect(published).not.toContain(figure);
    expect(study.result.some(r => r.approved)).toBe(true);
  }
});
