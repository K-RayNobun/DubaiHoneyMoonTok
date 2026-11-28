const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

  // Étape 1 : première section (Accroche) déjà visible
  await page.screenshot({ path: '/root/.hermes/cache/scratch/etape1_accroche.png', fullPage: true });
  console.log('ETAPE1_CAPTURED');

  // Attendre les animations
  await page.waitForTimeout(2000);

  // Étape 7 : scroller jusqu'à la dernière section (Avis)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(2000);

  await page.screenshot({ path: '/root/.hermes/cache/scratch/etape7_avis.png', fullPage: true });
  console.log('ETAPE7_CAPTURED');

  await browser.close();
})();
