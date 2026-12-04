import { test, expect } from '@playwright/test';

test('Verify the free trial consent requirement', async ({ page }) => {
    await page.goto('https://wingify.com/free-trial/');

    const businessEmail = page.getByRole('textbox', { name: 'Email' });
    await businessEmail.fill('vatsy@aps.com');

    const createAccount = page.getByRole('button', { name: 'Create a Free Trial Account' });
    await expect(createAccount).toBeDisabled();

    const AgreetoCommunicationsCheckbox = page.getByRole('checkbox', {
        name: /I agree to receive communications from Wingify/,
    });
    await AgreetoCommunicationsCheckbox.check();
    await expect(AgreetoCommunicationsCheckbox).toBeChecked();
    await expect(createAccount).toBeDisabled();

    const privacyAndTermsCheckbox = page.getByRole('checkbox', {
        name: /I agree to Wingify's Privacy Policy & Terms/,
    });
    await privacyAndTermsCheckbox.check();
    await expect(privacyAndTermsCheckbox).toBeChecked();
    await expect(createAccount).toBeEnabled();

});