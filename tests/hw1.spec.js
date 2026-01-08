import{test,expect} from '@playwright/test'
/*
test("demo",async({page})=>
{

    await page.goto("https://www.google.com/")
    await page.getByRole("combobox").fill("Bluemix Technologies")
    await page.getByRole("button",{name:"Google Search"}).click()    
    await page.pause()    

})*/


test('multi-tab navigation with clicks', async ({ browser }) => {
  const context = await browser.newContext();

  // First tab → Practice Test Automation homepage
  const page1 = await context.newPage();
  await page1.goto('https://practicetestautomation.com/');
  console.log('First tab:', await page1.title());

  // Click "Contact" link → open in new tab
  const [page2] = await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'Contact' }).click({ modifiers: ['Shift'] }) 
    // Shift+Click forces new tab
  ]);
  await page2.waitForLoadState();
  console.log('Second tab:', await page2.title());

  // On Contact page, click "Blog" → open in new tab
  const [page3] = await Promise.all([
    context.waitForEvent('page'),
    page2.getByRole('link', { name: 'Blog' }).click({ modifiers: ['Shift'] })
  ]);
  await page3.waitForLoadState();
  console.log('Third tab:', await page3.title());

  // 👉 Switch back to first tab
  await page1.bringToFront();
  console.log('Back to first tab:', await page1.title());

  await page1.pause()
});
