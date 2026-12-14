import { test, expect } from '@playwright/test';

// Revisión básica de cada página: carga sin errores de consola,
// sin scroll horizontal y con captura de página completa.
const paginas = ['/'];

for (const ruta of paginas) {
  test(`revisión visual ${ruta}`, async ({ page }, info) => {
    const errores = [];
    page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
    page.on('pageerror', (e) => errores.push(e.message));

    await page.goto(ruta, { waitUntil: 'networkidle' });
    const desborda = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    await page.screenshot({ path: `capturas/${info.project.name}${ruta === '/' ? '-inicio' : ruta.replace(/\//g, '-')}.png`, fullPage: true });

    expect(errores, 'errores de consola').toEqual([]);
    expect(desborda, 'scroll horizontal').toBe(false);
  });
}
