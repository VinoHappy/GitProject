import {test,expect,chromium} from '@playwright/test'


test("tab",async() => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();

  // First tab → Google
  const page1 = await context.newPage();
  await page1.goto('https://www.google.com');

 // Simulate opening Wikipedia in new tab
  const [page2] = await Promise.all([
    context.waitForEvent('page'),
    page1.evaluate(() => window.open('https://www.wikipedia.org'))
  ]);

  // Simulate opening YouTube in new tab from Wikipedia
  const [page3] = await Promise.all([
    context.waitForEvent('page'),
    page2.evaluate(() => window.open('https://www.youtube.com'))
  ]);

  // Work on third tab (YouTube)
  await page3.waitForLoadState();
  console.log('Now on YouTube tab');

  // 👉 Switch back to first tab (Google)
  await page1.bringToFront();
  console.log('Back to Google tab');

await page1.pause()
})
