import {test,expect} from '@playwright/test';

test('BrowserStack Demo Workflow', async ({ page }) => {
  await page.goto('https://bstackdemo.com/signin');

  await page.getByText('Select Username').click();
  await page.getByRole('textbox').first().fill('demouser');
  await page.keyboard.press('Enter');

  await page.getByText('Select Password').click();
  await page.getByRole('textbox').last().fill('testingisfun99');
  await page.keyboard.press('Enter');

  await page.getByRole('button', { name: 'Log In' }).click();

  const iphoneCard = page.getByText('iPhone 12', { exact: true }).locator('xpath=..');
  await iphoneCard.getByText('Add to cart', { exact: true }).click();
  await page.getByText('1', { exact: true }).first().click();
  await page.getByText('Checkout', { exact: true }).click();
  await expect(page.getByText('Shipping Address')).toBeVisible();
  await page.getByRole('textbox', { name: 'First Name' }).fill('John');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
  await page.getByRole('textbox', { name: 'Address' }).fill('123 Main St');
  await page.getByRole('textbox', { name: 'State/Province'}).fill('New York');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('10001');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText(/Your Order has been successfully placed/i)).toBeVisible();
});