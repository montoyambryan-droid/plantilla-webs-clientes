// Capturas rápidas para que Claude revise el diseño con sus propios ojos.
// Uso: node scripts/capturas.mjs [url]   (por defecto http://localhost:3000)
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const url = process.argv[2] || 'http://localhost:3000';
const vistas = { escritorio: { width: 1440, height: 900 }, tablet: { width: 820, height: 1180 }, movil: { width: 390, height: 844 } };
mkdirSync('capturas', { recursive: true });

const browser = await chromium.launch();
for (const [nombre, viewport] of Object.entries(vistas)) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800); // deja terminar las animaciones de entrada
  await page.screenshot({ path: `capturas/${nombre}-arriba.png` });
  await page.screenshot({ path: `capturas/${nombre}-completa.png`, fullPage: true });
  await page.close();
  console.log(`capturas/${nombre}-*.png`);
}
await browser.close();
