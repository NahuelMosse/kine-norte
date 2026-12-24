import { test, expect } from '@playwright/test';

const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };

const messageOf = async (link) => new URL(await link.getAttribute('href')).searchParams.get('text');

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('la portada dice qué hace Kiné Norte, dónde atiende y cómo reservar', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/kinesiología y rehabilitación en Rosario/);
  await expect(page.getByRole('heading', { level: 1, name: 'Hasta arriba.' })).toBeVisible();
  const promise = page.locator('.promise');
  await expect(promise).toContainText('Con obra social o particular, de lunes a sábado.');
  await expect(promise.getByRole('link', { name: 'Reservar mi evaluación' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\?text=/);
});

test('la altura del brazo se maneja con el teclado', async ({ page }) => {
  await page.goto('/');
  const wall = page.getByRole('slider', { name: 'Altura del brazo' });
  await wall.focus();
  await page.keyboard.press('Home');
  await expect(wall).toHaveAttribute('aria-valuenow', '0');
  await page.keyboard.press('ArrowUp');
  await expect(wall).toHaveAttribute('aria-valuenow', '1');
});

test('el deporte, el día y la obra social elegidos van en el mensaje', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Al pádel' }).check({ force: true });
  await expect(page.locator('.facts p.on')).toContainText('El remate pide hombro');
  await page.getByRole('radio', { name: 'Jueves' }).check({ force: true });
  await page.getByRole('radio', { name: 'Obra social' }).check({ force: true });
  await page.getByLabel('¿Cuál?').fill('OSDE');
  const send = page.getByRole('link', { name: 'Mandar por WhatsApp' });
  await expect.poll(() => messageOf(send)).toContain('OSDE');
  const text = await messageOf(send);
  expect(text).toContain('al pádel');
  expect(text).toContain('jueves');
  await expect(page.locator('.say')).toHaveText(text);
});

for (const path of ['/kine-norte/', '/kine-norte/marca/']) {
  for (const viewport of [PHONE, DESKTOP]) {
    test(`${path} carga entera a ${viewport.width} px, sin errores ni desborde`, async ({ page }) => {
      const problems = [];
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      await page.setViewportSize(viewport);
      await page.goto(path);
      await scrollThrough(page);
      await page.waitForLoadState('networkidle');
      const broken = await page.locator('img').evaluateAll((all) => all.filter((i) => i.checkVisibility() && !i.naturalWidth).map((i) => i.currentSrc || i.src));
      expect(broken).toEqual([]);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

test('en el celular, lo que se toca mide 44 px o más', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/');
  const small = await page.locator('main a, main button, main label.mark, main label.sport, footer a').evaluateAll((all) => all
    .filter((e) => e.checkVisibility())
    .map((e) => ({ name: e.textContent.trim(), box: e.getBoundingClientRect() }))
    .filter(({ box }) => box.width && (box.height < 43.5 || box.width < 43.5))
    .map(({ name, box }) => `${name} ${Math.round(box.width)}x${Math.round(box.height)}`));
  expect(small).toEqual([]);
});

test('la imagen para compartir es una dirección absoluta', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://nahuelmosse.github.io/kine-norte/assets/og.jpg');
});
