import { expect, test } from 'bun:test';
import { getRouteMeta } from './routeMeta';
import { publicRoutes } from './publicRoutes';

test('every public page has a 120–160 character search description', () => {
  const bad = publicRoutes().map(path => [path, getRouteMeta(path).description.length]).filter(([, n]) => n < 120 || n > 160);
  expect(bad).toEqual([]);
});
