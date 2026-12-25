import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.route('**/*.mp3', (route) => route.abort());
  await page.addInitScript(() => {
    let paused = true;
    Object.defineProperty(HTMLMediaElement.prototype, 'paused', { get: () => paused });
    Object.defineProperty(HTMLMediaElement.prototype, 'error', { get: () => null });
    HTMLMediaElement.prototype.play = async function () {
      paused = false;
      this.dispatchEvent(new Event('play'));
    };
    HTMLMediaElement.prototype.pause = function () {
      paused = true;
      this.dispatchEvent(new Event('pause'));
    };
  });
});
test('keyboard, reduced motion and pause preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/flores-amarillas?n=Ana');
  const player = page.locator('#vinyl-player');
  await player.click();
  await expect(player).toHaveAttribute('aria-pressed', 'true');
  await player.click();
  await page.locator('#envelope').press('Enter');
  await expect(page.locator('#nombre')).toHaveText('¡Feliz día, Ana!');
  await expect(page.locator('#message')).toHaveCSS('opacity', '1');
  await expect(player).toHaveAttribute('aria-pressed', 'false');
});
test('mobile tap starts just one animation', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  await page.route('**/*.mp3', (route) => route.abort());
  await page.goto('http://127.0.0.1:5173/flores-amarillas');
  // The envelope continuously scales, so tap its center without waiting for stability.
  const box = await page.locator('#envelope').boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.locator('.particle')).toHaveCount(24);
  await expect(page.locator('#brush')).toHaveClass(/active/);
  await expect(page.locator('mask path').first()).toHaveCSS('opacity', '1');
  console.log(
    '60 frame duration (ms)',
    await page.evaluate(async () => {
      const start = performance.now();
      for (let i = 0; i < 60; i++) await new Promise(requestAnimationFrame);
      return performance.now() - start;
    }),
  );
  console.log(
    await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .map((r) => [r.name.split('/').pop(), r.transferSize]),
    ),
  );
  await page.close();
});
for (const status of [404, 503])
  test('API failure ' + status, async ({ page }) => {
    await page.route('**/messages/*', (route) =>
      route.fulfill({ status, headers: { 'Access-Control-Allow-Origin': '*' } }),
    );
    await page.goto('/m/01a0c62b-8b9d-70b3-bd46-67c148009047');
    if (status === 404) await expect(page).toHaveURL(/404.html/);
    else {
      await page.setViewportSize({ width: 320, height: 568 });
      await expect(page.getByRole('heading')).toBeInViewport();
      const retry = page.getByRole('button', { name: 'Reintentar' });
      await expect(retry).toBeFocused();
      await page.route('**/messages/*', (route) =>
        route.fulfill({
          json: { message: '¡Hola!' },
          headers: { 'Access-Control-Allow-Origin': '*' },
        }),
      );
      await retry.press('Enter');
      await expect(page.locator('#stage.ready')).toBeVisible();
      await expect(page.locator('#nombre')).toHaveText('¡Hola!');
    }
  });
