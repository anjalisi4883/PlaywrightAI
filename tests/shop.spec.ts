import { test, expect } from '@playwright/test';

test('Login, add iPhone X to cart, checkout, and validate order with India delivery', async ({ page }) => {
  // Step 1: Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Step 2: Sign in
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('[type="password"]').fill('Learning@830$3mK2');
  await page.locator('#terms').check();
  await page.locator('#signInBtn').click();

  // Step 3: Wait for shop page to load
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/shop/);

  // Step 4: Find iPhone X card and add it to the cart
  const iphoneCard = page.locator('.card').filter({ hasText: 'iphone X' });
  const addToCartButton = iphoneCard.getByRole('button', { name: /^Add/ });
  await expect(iphoneCard).toBeVisible();
  await addToCartButton.scrollIntoViewIfNeeded();
  await addToCartButton.click();

  // Step 5: Wait for cart count to update and navigate to checkout
  const cartLink = page.getByText(/Checkout\s*\(\s*1\s*\)/);
  await expect(cartLink).toContainText('( 1 )', { timeout: 5000 });
  await cartLink.click();

  // Step 6: Confirm iPhone X is in the cart
  await page.waitForLoadState('networkidle');
  const cartItem = page.locator('div.media').filter({ hasText: 'iphone X' });
  await expect(cartItem).toBeVisible();

  // Step 7: Proceed to checkout
  await page.locator('button.btn-success').click();

  // Step 8: Select India as delivery country
  await page.waitForLoadState('networkidle');
  const countryInput = page.getByRole('textbox', { name: /Please choose your delivery location/i });
  await countryInput.fill('India');

  // Step 9: Place the order
  await page.getByText('I agree with the term & Conditions').click();
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 10: Validate success message
  const successMessage = page.locator('.alert-success');
  await expect(successMessage).toContainText('Success!');
  await expect(successMessage).toContainText('Thank you! Your order will be delivered in next few weeks');
});
