import { test, expect } from '@playwright/test';

test('metadados e dados estruturados', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Prosa Lourdes | Comida Caseira e Mineira em Lourdes, BH');
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /comida caseira e culinária mineira em Belo Horizonte/);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /^https:\/\//);
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  const r = ld['@graph'][0];
  expect(r['@type']).toContain('Restaurant');
  expect(r.address.postalCode).toBe('30170-135');
  expect(r.openingHoursSpecification).toHaveLength(1);
  expect(r.openingHoursSpecification[0].opens).toBe('11:00');
  expect(r.aggregateRating).toBeUndefined();
  expect((await request.get('/robots.txt')).ok()).toBe(true);
  expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);
  expect(await page.locator('h1').count()).toBe(1);
});
