import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const IFOOD = 'https://www.ifood.com.br/delivery/belo-horizonte-mg/prosa-lourdes-centro';

test('sem erros de console, sem rolagem horizontal e com headline', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('maps') && errors.push(m.text()));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Comida de casa\.\s*Feita com\s*carinho/i);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

for (const w of [360, 390, 430, 768, 1024, 1440, 1920]) {
  test(`sem rolagem horizontal em ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  });
}

test('acessibilidade (axe) sem violações WCAG A/AA', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2500);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
});

test('links comerciais corretos', async ({ page }) => {
  await page.goto('/');
  const ifood = page.locator(`a[href="${IFOOD}"]`);
  expect(await ifood.count()).toBeGreaterThan(3);
  for (const a of await ifood.all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  }
  const wa = await page.locator('a[href*="api.whatsapp.com/send"]').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
  expect(wa.length).toBeGreaterThan(3);
  for (const h of wa) {
    const u = new URL(h);
    expect(u.searchParams.get('phone')).toBe('5531985803227');
    expect(u.searchParams.get('text')).toMatch(/^Olá!/);
  }
  await expect(page.locator('a[href^="https://linktr.ee/prosalourdes"]').first()).toBeVisible();
  await expect(page.locator('a[href*="google.com/maps/search"]').first()).toBeAttached();
});

test('não inventa dados: sem preços; horários do perfil; estrelas só nos depoimentos', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/R\$\s*\d/);
  expect(text).toContain('11h às 15h');
  expect(text).not.toMatch(/★|⭐|\b5,0\b/);
  const quotes = await page.locator('#depoimentos blockquote').count();
  await expect(page.locator('#depoimentos [aria-label="5 de 5 estrelas"]')).toHaveCount(quotes);
  await expect(page.locator('main [aria-label="5 de 5 estrelas"]')).toHaveCount(quotes);
});

test('menu mobile abre, navega e fecha', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('#menu-toggle');
  await toggle.click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await toggle.click();
  await page.locator('#mobile-menu a[href="#cardapio"]').click();
  await expect(page.locator('#mobile-menu')).toBeHidden();
});

test('barra inferior mobile aparece após o hero', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('[data-bar]')).toHaveAttribute('data-visible', 'false');
  await page.evaluate(() => scrollTo(0, 1400));
  await expect(page.locator('[data-bar]')).toHaveAttribute('data-visible', 'true');
});

test('galeria filtra por categoria', async ({ page }) => {
  await page.goto('/');
  const total = await page.locator('[data-item]').count();
  await page.click('[data-filter=saladas]');
  const expected = await page.locator('[data-item][data-cat=saladas]').count();
  expect(expected).toBeGreaterThan(0);
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(expected);
  await expect(page.locator('[data-filter=saladas]')).toHaveAttribute('aria-pressed', 'true');
  await page.click('[data-filter=todos]');
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(total);
});

test('lightbox abre, navega e fecha com ESC (quando há fotos reais)', async ({ page }) => {
  await page.goto('/');
  const opens = page.locator('[data-item]:not([hidden]) [data-open]');
  test.skip((await opens.count()) === 0, 'sem fotos reais na galeria ainda');
  await opens.first().click();
  await expect(page.locator('#lightbox')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox')).toBeHidden();
});
