import { chromium } from 'playwright';

async function screenshot(page, path, view) {
  if (view) await page.setViewportSize(view);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(400);
  await page.screenshot({ path, fullPage: false });
}

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
const ctx = await browser.newContext();

// Light desktop
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  await screenshot(page, '/tmp/final-light-desktop.png', { width: 1440, height: 900 });
  console.log('Light desktop done');
}

// Light mobile
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  await screenshot(page, '/tmp/final-light-mobile.png', { width: 375, height: 812 });
  console.log('Light mobile done');
}

// Dark desktop
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
  await screenshot(page, '/tmp/final-dark-desktop.png', { width: 1440, height: 900 });
  console.log('Dark desktop done');
}

// Dark mobile
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
  await screenshot(page, '/tmp/final-dark-mobile.png', { width: 375, height: 812 });
  console.log('Dark mobile done');
}

// Story detail light
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173/stories/presidential-roster-2027', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  await screenshot(page, '/tmp/final-story-light.png', { width: 1440, height: 900 });
  console.log('Story light done');
}

// Story detail dark
{
  const page = await ctx.newPage();
  await page.goto('http://localhost:5173/stories/presidential-roster-2027', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
  await screenshot(page, '/tmp/final-story-dark.png', { width: 1440, height: 900 });
  console.log('Story dark done');
}

await browser.close();
console.log('All screenshots complete');
