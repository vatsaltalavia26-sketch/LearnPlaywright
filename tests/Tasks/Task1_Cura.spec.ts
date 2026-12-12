import { test, expect } from '@playwright/test';

test('verify Cura Health Service', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    await page.locator('//a[@id="btn-make-appointment"]').click();
    await page.locator('//input[@id="txt-username"]').fill('John Doe');
    await page.locator('//input[@id="txt-password"]').fill('ThisIsNotAPassword');
    await page.locator('//button[@id="btn-login"]').click();

    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
});