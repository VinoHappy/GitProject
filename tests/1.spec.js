import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/")
  await page.getByRole("textbox",{name:"username"}).fill("student")
  await page.getByRole("textbox",{name:"password"}).fill("Password123")
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page).toHaveURL(/logged-in-successfully/);
  await expect(page.getByText(/Congratulations|successfully logged in/i)).toBeVisible()

});

test('test1', async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/")
  await page.getByRole("textbox",{name:"username"}).fill("tudent")
  await page.getByRole("textbox",{name:"password"}).fill("Password123")
  await page.getByRole("button", { name: "Submit" }).click()
  const err = page.getByText("Your username is invalid!")
  await expect(err).toBeVisible();

});

test('test3', async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/")
  await page.getByRole("textbox",{name:"username"}).fill("student")
  await page.getByRole("textbox",{name:"password"}).fill("assword123")
  await page.getByRole("button", { name: "Submit" }).click()
  const err = page.getByText("Your password is invalid!")
  await expect(err).toBeVisible();
});